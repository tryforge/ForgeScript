"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Context = exports.CalendarType = exports.HTTPContentType = void 0;
const discord_js_1 = require("discord.js");
const Container_1 = require("./Container");
const Return_1 = require("./Return");
const Logger_1 = require("./Logger");
const contextNoop_1 = __importDefault(require("../../functions/contextNoop"));
var HTTPContentType;
(function (HTTPContentType) {
    HTTPContentType[HTTPContentType["Json"] = 0] = "Json";
    HTTPContentType[HTTPContentType["Text"] = 1] = "Text";
})(HTTPContentType || (exports.HTTPContentType = HTTPContentType = {}));
var CalendarType;
(function (CalendarType) {
    CalendarType["Buddhist"] = "buddhist";
    CalendarType["Chinese"] = "chinese";
    CalendarType["Coptic"] = "coptic";
    CalendarType["Dangi"] = "dangi";
    CalendarType["Ethioaa"] = "ethioaa";
    CalendarType["Ethiopic"] = "ethiopic";
    CalendarType["Gregory"] = "gregory";
    CalendarType["Hebrew"] = "hebrew";
    CalendarType["Indian"] = "indian";
    CalendarType["Islamic"] = "islamic";
    CalendarType["IslamicUmalqura"] = "islamic-umalqura";
    CalendarType["IslamicTbla"] = "islamic-tbla";
    CalendarType["IslamicCivil"] = "islamic-civil";
    CalendarType["IslamicRgsa"] = "islamic-rgsa";
    CalendarType["Iso8601"] = "iso8601";
    CalendarType["Japanese"] = "japanese";
    CalendarType["Persian"] = "persian";
    CalendarType["Roc"] = "roc";
})(CalendarType || (exports.CalendarType = CalendarType = {}));
class Context {
    runtime;
    #cache = {};
    executionTimestamp;
    http = {};
    automodRule = {};
    invite = {};
    scheduledEvent = {};
    component = {};
    messageSearch = {};
    timezone = "UTC";
    calendar;
    permissionOverwrites;
    #keywords = {};
    #environment = {};
    #localFunctions = {};
    _reason;
    container;
    constructor(runtime) {
        this.runtime = runtime;
        if (runtime.environment)
            this.#environment = runtime.environment;
        if (runtime.keywords)
            this.#keywords = runtime.keywords;
        if (runtime.localFunctions)
            this.#localFunctions = runtime.localFunctions;
        this.container = runtime.container ??= new Container_1.Container();
    }
    get client() {
        return this.runtime.client;
    }
    set obj(o) {
        this.runtime.obj = o;
        this.clearCache();
    }
    set reason(str) {
        this._reason = str;
    }
    get reason() {
        const str = this._reason;
        this._reason = undefined;
        return str;
    }
    get cmd() {
        return this.runtime.command;
    }
    get obj() {
        return this.runtime.obj;
    }
    get args() {
        return this.runtime.args ?? [];
    }
    get states() {
        return this.runtime.states;
    }
    get automod() {
        return this.#cache.automod ??= this.obj instanceof discord_js_1.AutoModerationActionExecution ? this.obj : null;
    }
    get entitlement() {
        return this.#cache.entitlement ??= this.obj instanceof discord_js_1.Entitlement ? this.obj : null;
    }
    get subscription() {
        return this.#cache.subscription ??= this.obj instanceof discord_js_1.Subscription ? this.obj : null;
    }
    get member() {
        return (this.#cache.member ??=
            this.obj instanceof discord_js_1.GuildMember
                ? this.obj
                : "member" in this.obj && this.obj.member instanceof discord_js_1.GuildMember
                    ? this.obj.member
                    : null);
    }
    get emoji() {
        return (this.#cache.emoji ??= this.obj instanceof discord_js_1.Emoji ? this.obj : null);
    }
    get sticker() {
        return (this.#cache.sticker ??= this.obj instanceof discord_js_1.Sticker ? this.obj : null);
    }
    get sound() {
        return (this.#cache.sound ??= this.obj instanceof discord_js_1.SoundboardSound ? this.obj : null);
    }
    get role() {
        return (this.#cache.role ??= this.obj instanceof discord_js_1.Role ? this.obj : null);
    }
    get reaction() {
        return (this.#cache.reaction ??= this.obj instanceof discord_js_1.MessageReaction ? this.obj : null);
    }
    get interaction() {
        return (this.#cache.interaction ??= this.obj instanceof discord_js_1.BaseInteraction ? this.obj : null);
    }
    get command() {
        return (this.#cache.command ??=
            this.interaction && "command" in this.interaction
                ? this.interaction.command
                : null);
    }
    get message() {
        return (this.#cache.message ??=
            "message" in this.obj && this.obj.message
                ? this.obj.message
                : this.obj instanceof discord_js_1.Message
                    ? this.obj
                    : null);
    }
    get user() {
        return (this.#cache.user ??=
            "user" in this.obj
                ? this.obj.user
                : "author" in this.obj
                    ? this.obj.author
                    : this.obj instanceof discord_js_1.User
                        ? this.obj
                        : "member" in this.obj
                            ? this.obj.member?.user ?? null
                            : null);
    }
    get guild() {
        return (this.#cache.guild ??=
            "guild" in this.obj
                ? this.obj.guild
                : this.obj instanceof discord_js_1.Guild
                    ? this.obj
                    : "message" in this.obj
                        ? this.obj.message.guild
                        : null);
    }
    get channel() {
        return (this.#cache.channel ??=
            "channel" in this.obj
                ? this.obj.channel?.partial
                    ? null
                    : this.obj.channel
                : this.obj instanceof discord_js_1.BaseChannel
                    ? this.obj
                    : "message" in this.obj
                        ? this.obj.message.channel
                        : null);
    }
    async handle(fn, cb) {
        const unwrap = await fn["resolveArgs"](this);
        // If not success, return error.
        if (!unwrap.success) {
            return unwrap;
        }
        // Call the callback.
        return cb(unwrap.value);
    }
    async alert(content) {
        if (this.runtime.redirectErrorsToConsole) {
            this.noop(content);
            if (!this.runtime.errorCode)
                return;
            this.container.reset();
            const rt = await this.runtime.errorCode(this, content);
            if (rt.error)
                this.noop(rt.value);
            if (!rt.success)
                return;
            this.container.content = rt.value;
            return this.container.send(this.obj);
        }
        this.container.reset();
        return this.container.send(this.obj, content);
    }
    handleNotSuccess(fn, rt) {
        if (fn.data.silent)
            return false;
        else if (rt.return && this.runtime.allowTopLevelReturn) {
            throw new Return_1.Return(Return_1.ReturnType.Return, rt.value);
        }
        else if (rt.return || rt.break || rt.continue) {
            const log = ":x: " + Return_1.ReturnType[rt.type] + " statements are not allowed in outer scopes.";
            this.alert(log).catch(Logger_1.Logger.error.bind(null, log));
        }
        else if (rt.error) {
            const err = rt.value;
            this.alert(err.message).catch(Logger_1.Logger.error.bind(null, err));
        }
        return false;
    }
    clearHttpOptions() {
        this.http = {};
    }
    clearAutomodRuleOptions() {
        this.automodRule = {};
    }
    clearScheduledEventOptions() {
        this.scheduledEvent = {};
    }
    clearInviteOptions() {
        this.invite = {};
    }
    clearMessageSearchOptions() {
        this.messageSearch = {};
    }
    /**
     * Fetches all emojis of the application.
     * @param once Whether to fetch only when the collection is empty.
     */
    async fetchApplicationEmojis(once) {
        const { emojis } = this.client.application;
        if (once && emojis.cache.size)
            return emojis.cache;
        return await emojis.fetch().catch(this.noop);
    }
    traverseDeleteEnvironmentKey(...keys) {
        let data = this.#environment;
        for (const key of keys.slice(0, -1)) {
            if (!Object.hasOwn(data, key))
                return false;
            data = data[key];
            if (typeof data !== "object" || data === null)
                return false;
        }
        const key = keys.at(-1);
        if (key === undefined)
            return false;
        if (Array.isArray(data)) {
            const index = key.trim() ? Number(key) : NaN;
            return Number.isInteger(index) && (index >= -data.length) && (data.splice(index, 1).length > 0);
        }
        return Object.hasOwn(data, key) && delete data[key];
    }
    traverseAddEnvironmentKey(value, ...keys) {
        let data = this.#environment;
        for (const key of keys.slice(0, -1)) {
            if (!Object.hasOwn(data, key))
                return false;
            data = data[key];
            if (typeof data !== "object" || data === null)
                return false;
        }
        const lastKey = keys.at(-1);
        if (lastKey === undefined || lastKey === "__proto__")
            return false;
        data[lastKey] = value;
        return true;
    }
    static traverseGetValue(previous, ...args) {
        if (!previous)
            return previous;
        for (let i = 0, len = args.length; i < len; i++) {
            const key = args[i];
            if (key in Object.prototype && !Object.hasOwn(previous, key))
                return;
            previous = previous[key];
            if (typeof previous !== "object" || previous === null)
                break;
        }
        return previous;
    }
    setEnvironmentKey(name, value) {
        return (this.#environment[name] = value);
    }
    deleteEnvironmentKey(name) {
        return delete this.#environment[name];
    }
    getEnvironmentKey(...args) {
        return Context.traverseGetValue(this.#environment, ...args);
    }
    getKeyword(name) {
        return Object.hasOwn(this.#keywords, name) ? this.#keywords[name] : undefined;
    }
    deleteKeyword(name) {
        return delete this.#keywords[name];
    }
    setKeyword(name, value) {
        return (this.#keywords[name] = value);
    }
    hasKeyword(name) {
        return Object.hasOwn(this.#keywords, name);
    }
    getLocalFunction(name) {
        return Object.hasOwn(this.#localFunctions, name) ? this.#localFunctions[name] : undefined;
    }
    deleteLocalFunction(name) {
        return delete this.#localFunctions[name];
    }
    setLocalFunction(name, data) {
        return (this.#localFunctions[name] = data);
    }
    clearKeywords() {
        this.#keywords = {};
    }
    clearEnvironment() {
        this.#environment = {};
    }
    isSelectMenu() {
        return !!this.interaction && this.interaction.isAnySelectMenu();
    }
    isContextCommand() {
        return !!this.interaction && this.interaction.isContextMenuCommand();
    }
    isCommand() {
        return !!this.interaction && this.interaction.isChatInputCommand();
    }
    getEnvironmentInstance(type, ...keys) {
        const got = this.getEnvironmentKey(...keys);
        return (got && got instanceof type ? got : null);
    }
    hasInstance(key, type) {
        return this[key] !== undefined && this[key] instanceof type;
    }
    get(key) {
        return this[key];
    }
    hasDisabledConsoleErrors() {
        return this.runtime.disableConsoleErrors || (this.runtime.disableConsoleErrors === undefined && this.cmd?.hasDisabledConsoleErrors(this.client));
    }
    getInstance(key, type) {
        if (this.hasInstance(key, type))
            return this[key];
        return null;
    }
    error() {
        throw null;
    }
    get getExtension() {
        return this.client.getExtension.bind(this.client);
    }
    cloneEmpty() {
        return new Context({ ...this.runtime });
    }
    /**
     * Clones keywords, environment vars, and local functions.
     * @returns
     */
    clone(props, syncVars = false) {
        const empty = this.cloneEmpty();
        empty.#keywords = syncVars ? this.#keywords : { ...this.#keywords };
        empty.#environment = syncVars ? this.#environment : { ...this.#environment };
        empty.#localFunctions = syncVars ? this.#localFunctions : { ...this.#localFunctions };
        if (props) {
            const keys = Object.keys(props);
            for (let i = 0, len = keys.length; i < len; i++) {
                const key = keys[i];
                Reflect.set(empty.runtime, key, props[key]);
            }
        }
        return empty;
    }
    cloneRuntime() {
        this.runtime.keywords = this.#keywords;
        this.runtime.environment = this.#environment;
        this.runtime.localFunctions = this.#localFunctions;
        return this.runtime;
    }
    clearCache() {
        this.#cache = {};
    }
    get noop() {
        return contextNoop_1.default.bind(this);
    }
}
exports.Context = Context;
//# sourceMappingURL=Context.js.map