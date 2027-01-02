"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.ForgeClient = void 0;
const discord_js_1 = require("discord.js");
const managers_1 = require("../managers");
const structures_1 = require("../structures");
const _1 = require(".");
const VoiceTracker_1 = require("../structures/trackers/VoiceTracker");
const Interpreter_1 = require("./Interpreter");
const package_json_1 = require("../../package.json");
(0, discord_js_1.disableValidators)();
class ForgeClient extends discord_js_1.Client {
    commands = new managers_1.NativeCommandManager(this);
    applicationCommands = new managers_1.ApplicationCommandManager(this);
    events = new managers_1.EventManager(this);
    cooldowns = new managers_1.CooldownManager(this);
    functions = new managers_1.ForgeFunctionManager(this);
    threading = new managers_1.ThreadManager(this);
    websockets = new Map();
    timeouts = new Map();
    intervals = new Map();
    globalVariables = {};
    version = package_json_1.version;
    constructor(options) {
        super({
            partials: [
                discord_js_1.Partials.User,
                discord_js_1.Partials.Channel,
                discord_js_1.Partials.GuildMember,
                discord_js_1.Partials.GuildScheduledEvent,
                discord_js_1.Partials.Message,
                discord_js_1.Partials.Reaction,
                discord_js_1.Partials.ThreadMember,
                discord_js_1.Partials.SoundboardSound,
            ],
            ...options,
        });
        this.#init(options);
    }
    #init(raw) {
        if (this.options.logLevel !== undefined)
            structures_1.Logger.Priority = this.options.logLevel;
        if (this.options.mobile) {
            Reflect.set(discord_js_1.DefaultWebSocketManagerOptions.identifyProperties, "browser", "Discord iOS");
        }
        if (this.options.useInviteSystem) {
            this.options.trackers ??= {};
            this.options.trackers.invites = true;
            structures_1.Logger.deprecated("ForgeClient#useInviteSystem is deprecated and will be removed in future versions, please use ForgeClient#trackers#invites instead.");
        }
        if (this.options.extensions?.length) {
            for (const ext of this.options.extensions)
                ext["validateAndInit"](this);
        }
        managers_1.FunctionManager.loadNative();
        managers_1.EventManager.loadNative();
        if (this.options.trackers) {
            if (this.options.trackers.invites)
                structures_1.InviteTracker["init"](this);
            if (this.options.trackers.voice)
                VoiceTracker_1.VoiceTracker["init"](this);
        }
        if (this.options.functions) {
            this.functions.load(this.options.functions);
        }
        if (this.options.commands) {
            this.commands.load(this.options.commands);
        }
        if (this.options.events?.length) {
            this.events.load(managers_1.NativeEventName, this.options.events);
        }
        // At last, load prefixes
        this.options.prefixes = raw.prefixes?.map((x) => _1.Compiler.compile(x)) ?? [];
    }
    getExtension(type, required) {
        const finder = this.options.extensions?.find((x) => typeof type === "string"
            ? (x.name === type || x.constructor.name === type)
            : x instanceof type);
        if (!finder && required) {
            throw new structures_1.ForgeError(null, structures_1.ErrorType.ExtensionNotFound, typeof type === "string" ? type : type.constructor.name);
        }
        return (finder ?? null);
    }
    get(key) {
        return this[key];
    }
    async getPrefix(msg) {
        for (const raw of this.options.prefixes) {
            const resolved = await Interpreter_1.Interpreter.run({
                client: this,
                command: null,
                data: raw,
                obj: msg,
                redirectErrorsToConsole: true,
                doNotSend: true,
            });
            if (resolved !== null && (this.options.prefixCaseInsensitive
                ? msg.content.toLowerCase().startsWith(resolved.toLowerCase())
                : msg.content.startsWith(resolved))) {
                return resolved;
            }
        }
        return null;
    }
    canRespondToBots(cmd) {
        return !!cmd.data.allowBots || (!!this.options.allowBots && cmd.data.allowBots === undefined);
    }
    /**
     * Returns all available command managers.
     */
    get commandManagers() {
        const arr = new Array(this.commands);
        if (this.options.extensions?.length) {
            for (const ext of this.options.extensions) {
                const manager = ext.getCommandManager();
                if (!manager)
                    continue;
                arr.push(manager);
            }
        }
        return arr;
    }
    async login(token) {
        for (const ext of this.options.extensions ?? [])
            await ext["runLogin"](this);
        // Must run after the extension hooks, they can still register functions
        for (const manager of this.commandManagers)
            manager.toArray().forEach((x) => x.compiled);
        this.applicationCommands.toArray().forEach((x) => x.compiled);
        const str = await super.login(token ?? this.options.token);
        await this.applicationCommands.registerGlobal();
        return str;
    }
    async destroy() {
        for (const ext of [...(this.options.extensions ?? [])].reverse())
            await ext["runDestroy"](this);
        await super.destroy();
    }
}
exports.ForgeClient = ForgeClient;
//# sourceMappingURL=ForgeClient.js.map