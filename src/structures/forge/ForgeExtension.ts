/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import type { GatewayIntentsString } from "discord.js"
import type { ForgeClient } from "../../core"
import { BaseCommandManager, FunctionManager } from "../../managers"
import { ForgeError, ErrorType } from "./ForgeError"
import { Logger } from "../@internal/Logger"
import satisfiesVersion from "../../functions/satisfiesVersion"

export abstract class ForgeExtension {
    private _commands?: BaseCommandManager<unknown> | null
    private _initializing?: Promise<void>

    /**
     * The package name of this extension, e.g. `forge.db`.
     */
    public abstract name: string
    /**
     * The display name of this extension, e.g. `ForgeDB`.
     */
    public abstract displayName: string
    /**
     * The short description of this extension.
     */
    public abstract description: string
    /**
     * The current version of this extension.
     */
    public abstract version: string

    /**
     * The ForgeScript versions this extension works with.
     * Supports exact versions and range specifiers (`^`, `~`, `>=` or `*`).
     */
    public targetVersions?: string[]

    /**
     * A list of extension names this extension requires.
     * 
     * @example
     * ```ts
     * requiredExtensions: ["forge.db"]
     * ```
     * @example
     * ```ts
     * requiredExtensions: { 
     *   "forge.db": "^1.0.0" // With version range
     * }
     * ```
     */
    public requiredExtensions?: string[] | Record<string, string>

    /**
     * The gateway intents this extension requires.
     */
    public requiredIntents?: GatewayIntentsString[]

    public abstract init(client: ForgeClient): void | Promise<void>

    /**
     * Awaited before the client connects to Discord.
     */
    public onLogin?(client: ForgeClient): void | Promise<void>
    /**
     * Awaited before the client is destroyed.
     */
    public onDestroy?(client: ForgeClient): void | Promise<void>

    /**
     * The names of required extensions, without version ranges.
     */
    public get requiredExtensionNames() {
        const required = this.requiredExtensions ?? []
        return Array.isArray(required) ? required : Object.keys(required)
    }

    /**
     * The custom {@link Logger} for this extension.
     */
    protected get logger() {
        const tag = `[${this.displayName}]`
        return {
            info: (...args: unknown[]) => Logger.info(tag, ...args),
            warn: (...args: unknown[]) => Logger.warn(tag, ...args),
            error: (...args: unknown[]) => Logger.error(tag, ...args),
            debug: (...args: unknown[]) => Logger.debug(tag, ...args),
            deprecated: (...args: unknown[]) => Logger.deprecated(tag, ...args),
        }
    }

    protected validateAndInit(client: ForgeClient) {
        this._validate(client)

        try {
            const result = this.init(client)
            if (result instanceof Promise)
                this._initializing = result.then(this._loaded, this._failed)
            else this._loaded()
        } catch (error) {
            this._failed(error)
        }
    }

    protected async runLogin(client: ForgeClient) {
        await this._initializing

        try {
            await this.onLogin?.(client)
        } catch (error) {
            this.logger.error("Extension login hook failed:", error)
        }
    }

    protected async runDestroy(client: ForgeClient) {
        try {
            await this.onDestroy?.(client)
        } catch (error) {
            this.logger.error("Extension destroy hook failed:", error)
        }
    }

    protected load(path: string) {
        return FunctionManager.load(this.name, path)
    }

    public getCommandManager() {
        if (this._commands !== undefined)
            return this._commands

        const keys = Object.getOwnPropertyNames(this)
        for (const key of keys) {
            const value = Reflect.get(this, key)
            if (value instanceof BaseCommandManager)
                return this._commands = value
        }

        return this._commands = null
    }

    private _validate(client: ForgeClient) {
        const version = client.version

        if (this.targetVersions?.length && !this.targetVersions.some((x) => satisfiesVersion(version, x)))
            throw new ForgeError(null, ErrorType.UnsupportedExtensionVersion, this.name, version)

        const ranges = Array.isArray(this.requiredExtensions) ? {} : this.requiredExtensions ?? {}
        for (const wanted of this.requiredExtensionNames) {
            const found = client.options.extensions!.find((x) => x.name === wanted)
            const range = ranges[wanted] as string | undefined

            if (!found || (range && !satisfiesVersion(found.version, range))) {
                throw new ForgeError(
                    null,
                    ErrorType.RequiredExtension,
                    this.name,
                    range ? `${wanted}@${range}` : wanted
                )
            }
        }

        const missing = this.requiredIntents?.length ? client.options.intents.missing(this.requiredIntents) : []
        if (missing.length)
            this.logger.warn(`Extension requires the following intents to function: ${missing.join(", ")}`)
    }

    private _loaded() {
        Logger.info(`Extension ${this.name}@${this.version} has been loaded!`)
    }

    private _failed(error: unknown) {
        Logger.error(`Extension ${this.name}@${this.version} failed to load:`, error)
    }
}