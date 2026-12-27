/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { Locale } from "discord.js"
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs"
import { type EnumLike, type IArg, type INativeFunction, Logger } from "../structures"
import { EventManager, FunctionManager } from "../managers"
import { enumToArray } from "./enum"
import { join, relative } from "path"
import { cwd, exit } from "process"

const FunctionNameRegex = /(name: "\$?(\w+)"),?/m
const FunctionCategoryRegex = /\r?\n(.*)(category: "\$?(\w+)"),?/m
const ArgEnumRegex = /(?:enum: +(\w+),?|Arg\.(?:\w+)Enum\([\r\n\t ]*(\w+))/gim
const OutputRegex = /output:(array(<[A-Za-z.]+>)?\((\w+)?\)|(\w+)|ArgType.(\w+)|\[((array(<[A-Za-z.]+>)?\(\w*\)|\w+|ArgType\.\w+),?)+\]),/im

const translations = {
    functions: {} as Record<string, any>,
    events: {} as Record<string, any>
}

function getOutputValues(fn: INativeFunction<IArg[]>, txt: string, enums: Record<string, string[]>) {
    const output = OutputRegex.exec(txt.replace(/[^0-9A-Za-z:,.[\]<>()|]/gm, ""))?.[1].replace(/[[\]]/g, "").trim()

    if (!output) {
        if (fn.output) {
            Logger.error(`OUTPUT LOOKUP FAILURE: in ${fn.name}, out: ${output}`)
            exit()
        }

        return null
    }

    const arr = new Array<string>()

    let i = 0
    for (const out of output.split(/,/)) {
        const arrMatch = /array(?:<(.*)>)?\((\w+)?\)/gim.exec(out)
        const match = out.match(/\.(\w+)/)?.[1]
        if (!arrMatch && match)
            arr.push(match)
        else {
            if (arrMatch) {
                const [, raw, enumName] = arrMatch
                const types = raw?.replaceAll("ArgType.", "") ?? enumName
                const isMultiple = types.includes("|")
                arr.push(
                    `${isMultiple ? `(${types.trim().split("|").join(" | ")})` : types}[]`
                )

                if (enumName) {
                    const en = Array.isArray(fn.output) ? fn.output[i] as EnumLike : fn.output as EnumLike
                    if (!(enumName in enums))
                        enums[enumName] = enumToArray(en)
                }
            } else {
                arr.push(out)
                const en = Array.isArray(fn.output) ? fn.output[i] as EnumLike : fn.output as EnumLike
                if (!(out in enums))
                    enums[out] = enumToArray(en)
            }
        }

        i++
    }

    return arr
}

export default async function (
    functionsAbsolutePath: string,
    mainCategoryName?: string,
    eventName?: string,
    warnOnNoOutput = false,
    expose?: Record<string, EnumLike>,
    eventsAbsolutePath?: string,
    /** @deprecated This parameter is no longer being used. */
    translate: Array<string | Locale> = []
) {
    let total = 0
    const enums: Record<string, string[]> = {}

    if (expose?.length)
        Object.entries(expose).forEach(x => enums[x[0]] = enumToArray(x[1]))

    Logger.info(`Loading functions from ${functionsAbsolutePath}`)
    FunctionManager.load("Metadata", functionsAbsolutePath)
    Logger.info(`Loaded ${FunctionManager["Functions"].size} functions`)

    const metaOutPath = "./metadata"
    if (!existsSync(metaOutPath)) mkdirSync(metaOutPath)

    const toSrcPath = (absPath: string) => relative(cwd(), absPath).replace(/\\/g, "/").replace(/^dist\//, "src/")

    writeFileSync(join(metaOutPath, "paths.json"), JSON.stringify({
        functions: toSrcPath(functionsAbsolutePath),
        ...(eventsAbsolutePath && { events: toSrcPath(eventsAbsolutePath) })
    }), "utf-8")

    const v = require(cwd() + "/package.json").version

    if (mainCategoryName) {
        for (const [, fn] of FunctionManager["Functions"]) {
            const nativePath = fn.path.replace(".js", ".ts").replace("dist", "src")
            let txt = readFileSync(nativePath, "utf-8")
            const enumNames = Array.from(txt.matchAll(ArgEnumRegex))
            if (enumNames.length) {
                let i = 0
                for (const arg of fn.data.args!) {
                    if (arg.enum) {
                        const data = enumNames[i++]
                        const name = data[1] ?? data[2]
                        Reflect.set(arg, "enumName", name)
                        if (name in enums)
                            continue
                        enums[name] = enumToArray(arg.enum)
                    }
                }
            }

            const output = getOutputValues(fn.data, txt, enums)
            if (output?.length)
                Reflect.set(fn.data, "output", output)
            else {
                if (warnOnNoOutput)
                    Logger.warn(`Function ${fn.name} does not return anything!`)
                total++
                Reflect.deleteProperty(fn.data, "output")
            }

            let modified = false
            const pathSplits = fn.path.split(/(?:\\|\/)/gim)
            const category = pathSplits.at(-2) === mainCategoryName ? null : pathSplits.at(-2)!
            if (category)
                Reflect.set(fn.data, "category", category)

            if (txt.includes("category: ")) {
                Logger.warn("Deleting category block from " + fn.name)
                txt = txt.replace(FunctionCategoryRegex, "")
                modified = true
            }

            if (!fn.data.version) {
                const { name, ...rest } = fn.data
                Reflect.set(fn, "data", { name, version: v, ...rest })
                txt = txt.replace(FunctionNameRegex, `$1,\n    version: "${v}",`)
                modified = true
            }

            if (modified)
                writeFileSync(nativePath, txt)

            const func: Record<string, any> = {}
            func.description = fn.data.description

            if (fn.data.args?.length) {
                func.args = {}

                for (const arg of fn.data.args) {
                    func.args[arg.name] = {
                        description: arg.description
                    }
                }

                if (!Object.keys(func.args).length)
                    delete func.args
            }

            translations.functions[fn.name] = func
        }

        if (warnOnNoOutput)
            Logger.warn(`${total.toLocaleString()} functions are missing output value`)

        writeFileSync(join(metaOutPath, "enums.json"), JSON.stringify(enums), "utf-8")
        writeFileSync(join(metaOutPath, "functions.json"), JSON.stringify(FunctionManager.toJSON()))
    }

    if (eventName) {
        if (!eventsAbsolutePath)
            throw new Error("An absolute path to events must be provided")

        Logger.info(`Loading events from ${eventsAbsolutePath}`)
        EventManager.load(eventName, eventsAbsolutePath)
        const events = Object.values(EventManager["Loaded"]![eventName]!)
        Logger.info(`Loaded ${events.length} events from ${eventsAbsolutePath}`)

        for (const event of events) {
            const nativePath = `${eventsAbsolutePath.replace("dist", "src")}/${event!.name}.ts`
            const txt = readFileSync(nativePath, "utf-8")

            if (!event.data.version) {
                const { name, ...rest } = event.data
                Reflect.set(event, "data", { name, version: v, ...rest })
                writeFileSync(nativePath, txt.replace(FunctionNameRegex, `$1,\n    version: "${v}",`))
            }

            const ev: Record<string, any> = {}
            ev.description = event.data.description
            translations.events[event.name] = ev
        }

        writeFileSync(join(metaOutPath, "events.json"), JSON.stringify(EventManager.toJSON(eventName)))
    }

    const transOutPath = join(metaOutPath, "translations")
    if (!existsSync(transOutPath)) mkdirSync(transOutPath, { recursive: true })

    const transFile = join(transOutPath, "en.json")
    const json = JSON.stringify(translations)

    if (!existsSync(transFile) || readFileSync(transFile, "utf8") !== json) {
        Logger.info("Writing translation metadata...")
        writeFileSync(transFile, json, "utf8")
    }

    /* Deprecated.
    if (translate.length) {
        Logger.info("Now translating data, hold tight...")
        await translateData({
            languages: translate,
            events: eventName ? Object.values(EventManager["Loaded"]![eventName]!).map(x => x.data as unknown as IEvent<unknown, keyof unknown>) : [],
            functions: [...FunctionManager["Functions"].values()].map(x => x.data)
        })
    } */
}