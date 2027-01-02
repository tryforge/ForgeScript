"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ForgeExtension = void 0;
const managers_1 = require("../../managers");
const ForgeError_1 = require("./ForgeError");
const Logger_1 = require("../@internal/Logger");
const satisfiesVersion_1 = __importDefault(require("../../functions/satisfiesVersion"));
class ForgeExtension {
    _commands;
    _initializing;
    /**
     * The ForgeScript versions this extension works with.
     * Supports exact versions and range specifiers (`^`, `~`, `>=` or `*`).
     */
    targetVersions;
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
    requiredExtensions;
    /**
     * The gateway intents this extension requires.
     */
    requiredIntents;
    /**
     * The names of required extensions, without version ranges.
     */
    get requiredExtensionNames() {
        const required = this.requiredExtensions ?? [];
        return Array.isArray(required) ? required : Object.keys(required);
    }
    /**
     * The custom {@link Logger} for this extension.
     */
    get logger() {
        const tag = `[${this.constructor.name}]`;
        return {
            info: (...args) => Logger_1.Logger.info(tag, ...args),
            warn: (...args) => Logger_1.Logger.warn(tag, ...args),
            error: (...args) => Logger_1.Logger.error(tag, ...args),
            debug: (...args) => Logger_1.Logger.debug(tag, ...args),
            deprecated: (...args) => Logger_1.Logger.deprecated(tag, ...args),
        };
    }
    validateAndInit(client) {
        this._validate(client);
        try {
            const result = this.init(client);
            if (result instanceof Promise)
                this._initializing = result.then(() => this._loaded(), (error) => this._failed(error));
            else
                this._loaded();
        }
        catch (error) {
            this._failed(error);
        }
    }
    async runLogin(client) {
        await this._initializing;
        try {
            await this.onLogin?.(client);
        }
        catch (error) {
            this.logger.error("Extension login hook failed:", error);
        }
    }
    async runDestroy(client) {
        try {
            await this.onDestroy?.(client);
        }
        catch (error) {
            this.logger.error("Extension destroy hook failed:", error);
        }
    }
    load(path) {
        return managers_1.FunctionManager.load(this.name, path);
    }
    getCommandManager() {
        if (this._commands !== undefined)
            return this._commands;
        const keys = Object.getOwnPropertyNames(this);
        for (const key of keys) {
            const value = Reflect.get(this, key);
            if (value instanceof managers_1.BaseCommandManager)
                return this._commands = value;
        }
        return this._commands = null;
    }
    _validate(client) {
        const version = client.version;
        if (this.targetVersions?.length && !this.targetVersions.some((x) => (0, satisfiesVersion_1.default)(version, x)))
            throw new ForgeError_1.ForgeError(null, ForgeError_1.ErrorType.UnsupportedExtensionVersion, this.name, version);
        const ranges = Array.isArray(this.requiredExtensions) ? {} : this.requiredExtensions ?? {};
        for (const wanted of this.requiredExtensionNames) {
            const found = client.options.extensions.find((x) => x.name === wanted);
            const range = ranges[wanted];
            if (!found || (range && !(0, satisfiesVersion_1.default)(found.version, range))) {
                throw new ForgeError_1.ForgeError(null, ForgeError_1.ErrorType.RequiredExtension, this.name, range ? `${wanted}@${range}` : wanted);
            }
        }
        const missing = this.requiredIntents?.length ? client.options.intents.missing(this.requiredIntents) : [];
        if (missing.length)
            this.logger.warn(`Extension requires the following intents to function: ${missing.join(", ")}`);
    }
    _loaded() {
        Logger_1.Logger.info(`Extension ${this.name}@${this.version} has been loaded!`);
    }
    _failed(error) {
        Logger_1.Logger.error(`Extension ${this.name}@${this.version} failed to load:`, error);
    }
}
exports.ForgeExtension = ForgeExtension;
//# sourceMappingURL=ForgeExtension.js.map