"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = default_1;
const fs_1 = require("fs");
const managers_1 = require("../managers");
const structures_1 = require("../structures");
const enum_1 = require("./enum");
const path_1 = require("path");
const process_1 = require("process");
const FunctionNameRegex = /(name: "\$?(\w+)"),?/m;
const FunctionCategoryRegex = /\r?\n(.*)(category: "\$?(\w+)"),?/m;
const ArgEnumRegex = /(?:enum: +(\w+),?|Arg\.(?:\w+)Enum\([\r\n\t ]*(\w+))/gim;
const OutputRegex = /output:(array(<[A-Za-z.]+>)?\((\w+)?\)|(\w+)|ArgType.(\w+)|\[((array(<[A-Za-z.]+>)?\(\w*\)|\w+|ArgType\.\w+),?)+\]),/im;
const translations = {
    functions: {},
    events: {}
};
function getOutputValues(fn, txt, enums) {
    const output = OutputRegex.exec(txt.replace(/[^0-9A-Za-z:,.[\]<>()|]/gm, ""))?.[1].replace(/[[\]]/g, "").trim();
    if (!output) {
        if (fn.output) {
            structures_1.Logger.error(`OUTPUT LOOKUP FAILURE: in ${fn.name}, out: ${output}`);
            (0, process_1.exit)();
        }
        return null;
    }
    const arr = new Array();
    let i = 0;
    for (const out of output.split(/,/)) {
        const arrMatch = /array(?:<(.*)>)?\((\w+)?\)/gim.exec(out);
        const match = out.match(/\.(\w+)/)?.[1];
        if (!arrMatch && match)
            arr.push(match);
        else {
            if (arrMatch) {
                const [, raw, enumName] = arrMatch;
                const types = raw?.replaceAll("ArgType.", "") ?? enumName;
                const isMultiple = types.includes("|");
                arr.push(`${isMultiple ? `(${types.trim().split("|").join(" | ")})` : types}[]`);
                if (enumName) {
                    const en = Array.isArray(fn.output) ? fn.output[i] : fn.output;
                    if (!(enumName in enums))
                        enums[enumName] = (0, enum_1.enumToArray)(en);
                }
            }
            else {
                arr.push(out);
                const en = Array.isArray(fn.output) ? fn.output[i] : fn.output;
                if (!(out in enums))
                    enums[out] = (0, enum_1.enumToArray)(en);
            }
        }
        i++;
    }
    return arr;
}
async function default_1(functionsAbsolutePath, mainCategoryName, eventName, warnOnNoOutput = false, expose, eventsAbsolutePath, 
/** @deprecated This parameter is no longer being used. */
translate = []) {
    let total = 0;
    const enums = {};
    if (expose?.length)
        Object.entries(expose).forEach(x => enums[x[0]] = (0, enum_1.enumToArray)(x[1]));
    structures_1.Logger.info(`Loading functions from ${functionsAbsolutePath}`);
    managers_1.FunctionManager.load("Metadata", functionsAbsolutePath);
    structures_1.Logger.info(`Loaded ${managers_1.FunctionManager["Functions"].size} functions`);
    const metaOutPath = "./metadata";
    if (!(0, fs_1.existsSync)(metaOutPath))
        (0, fs_1.mkdirSync)(metaOutPath);
    const toSrcPath = (absPath) => (0, path_1.relative)((0, process_1.cwd)(), absPath).replace(/\\/g, "/").replace(/^dist\//, "src/");
    (0, fs_1.writeFileSync)((0, path_1.join)(metaOutPath, "paths.json"), JSON.stringify({
        functions: toSrcPath(functionsAbsolutePath),
        ...(eventsAbsolutePath && { events: toSrcPath(eventsAbsolutePath) })
    }), "utf-8");
    const v = require((0, process_1.cwd)() + "/package.json").version;
    if (mainCategoryName) {
        for (const [, fn] of managers_1.FunctionManager["Functions"]) {
            const nativePath = fn.path.replace(".js", ".ts").replace("dist", "src");
            let txt = (0, fs_1.readFileSync)(nativePath, "utf-8");
            const enumNames = Array.from(txt.matchAll(ArgEnumRegex));
            if (enumNames.length) {
                let i = 0;
                for (const arg of fn.data.args) {
                    if (arg.enum) {
                        const data = enumNames[i++];
                        const name = data[1] ?? data[2];
                        Reflect.set(arg, "enumName", name);
                        if (name in enums)
                            continue;
                        enums[name] = (0, enum_1.enumToArray)(arg.enum);
                    }
                }
            }
            const output = getOutputValues(fn.data, txt, enums);
            if (output?.length)
                Reflect.set(fn.data, "output", output);
            else {
                if (warnOnNoOutput)
                    structures_1.Logger.warn(`Function ${fn.name} does not return anything!`);
                total++;
                Reflect.deleteProperty(fn.data, "output");
            }
            let modified = false;
            const pathSplits = fn.path.split(/(?:\\|\/)/gim);
            const category = pathSplits.at(-2) === mainCategoryName ? null : pathSplits.at(-2);
            if (category)
                Reflect.set(fn.data, "category", category);
            if (txt.includes("category: ")) {
                structures_1.Logger.warn("Deleting category block from " + fn.name);
                txt = txt.replace(FunctionCategoryRegex, "");
                modified = true;
            }
            if (!fn.data.version) {
                const { name, ...rest } = fn.data;
                Reflect.set(fn, "data", { name, version: v, ...rest });
                txt = txt.replace(FunctionNameRegex, `$1,\n    version: "${v}",`);
                modified = true;
            }
            if (modified)
                (0, fs_1.writeFileSync)(nativePath, txt);
            const func = {};
            func.description = fn.data.description;
            if (fn.data.args?.length) {
                func.args = {};
                for (const arg of fn.data.args) {
                    func.args[arg.name] = {
                        description: arg.description
                    };
                }
                if (!Object.keys(func.args).length)
                    delete func.args;
            }
            translations.functions[fn.name] = func;
        }
        if (warnOnNoOutput)
            structures_1.Logger.warn(`${total.toLocaleString()} functions are missing output value`);
        (0, fs_1.writeFileSync)((0, path_1.join)(metaOutPath, "enums.json"), JSON.stringify(enums), "utf-8");
        (0, fs_1.writeFileSync)((0, path_1.join)(metaOutPath, "functions.json"), JSON.stringify(managers_1.FunctionManager.toJSON()));
    }
    if (eventName) {
        if (!eventsAbsolutePath)
            throw new Error("An absolute path to events must be provided");
        structures_1.Logger.info(`Loading events from ${eventsAbsolutePath}`);
        managers_1.EventManager.load(eventName, eventsAbsolutePath);
        const events = Object.values(managers_1.EventManager["Loaded"][eventName]);
        structures_1.Logger.info(`Loaded ${events.length} events from ${eventsAbsolutePath}`);
        for (const event of events) {
            const nativePath = `${eventsAbsolutePath.replace("dist", "src")}/${event.name}.ts`;
            const txt = (0, fs_1.readFileSync)(nativePath, "utf-8");
            if (!event.data.version) {
                const { name, ...rest } = event.data;
                Reflect.set(event, "data", { name, version: v, ...rest });
                (0, fs_1.writeFileSync)(nativePath, txt.replace(FunctionNameRegex, `$1,\n    version: "${v}",`));
            }
            const ev = {};
            ev.description = event.data.description;
            translations.events[event.name] = ev;
        }
        (0, fs_1.writeFileSync)((0, path_1.join)(metaOutPath, "events.json"), JSON.stringify(managers_1.EventManager.toJSON(eventName)));
    }
    const transOutPath = (0, path_1.join)(metaOutPath, "translations");
    if (!(0, fs_1.existsSync)(transOutPath))
        (0, fs_1.mkdirSync)(transOutPath, { recursive: true });
    const transFile = (0, path_1.join)(transOutPath, "en.json");
    const json = JSON.stringify(translations);
    if (!(0, fs_1.existsSync)(transFile) || (0, fs_1.readFileSync)(transFile, "utf8") !== json) {
        structures_1.Logger.info("Writing translation metadata...");
        (0, fs_1.writeFileSync)(transFile, json, "utf8");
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
//# sourceMappingURL=generateMetadata.js.map