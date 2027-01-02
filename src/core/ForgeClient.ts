/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import {
    disableValidators,
    ClientOptions,
    Client,
    IntentsBitField,
    Partials,
    DefaultWebSocketManagerOptions,
    Message,
} from "discord.js"
import {
    NativeCommandManager,
    EventManager,
    CooldownManager,
    ForgeFunctionManager,
    FunctionManager,
    NativeEventName,
    ApplicationCommandManager,
    ThreadManager,
    BaseCommandManager,
} from "../managers"
import {
    CommandType,
    LogPriority,
    ForgeExtension,
    Logger,
    InviteTracker,
    ClassType,
    ClassInstance,
    ForgeError,
    ErrorType,
    BaseCommand,
} from "../structures"
import type { WebSocket } from "ws"
import { type IExtendedCompilationResult, Compiler } from "."
import { VoiceTracker } from "../structures/trackers/VoiceTracker"
import { Interpreter } from "./Interpreter"
import { version } from "../../package.json"

disableValidators()

export interface ITrackers {
    invites?: boolean
    voice?: boolean
}

export interface IRestrictions {
    guildIDs?: string[]
    userIDs?: string[]
}

export interface IRawForgeClientOptions extends ClientOptions {
    /**
     * Specifies a folder (path) to load all commands from it.
     */
    commands?: string

    /**
     * The discord.js events the bot will listen to.
     */
    events?: CommandType[]

    /**
     * The prefixes the bot will act upon for command messages.
     */
    prefixes?: string[]

    /**
     * Whether prefixes should be case-insensitive, this only affects letters.
     * 
     * @default false
     */
    prefixCaseInsensitive?: boolean

    /**
     * Specifies the logs to be received.
     * 
     * @default LogPriority.Medium
     */
    logLevel?: LogPriority

    /**
     * Specifies a folder (path) to load all custom functions from it.
     */
    functions?: string

    /**
     * Allows the bot to execute events triggered by other bots (and itself).
     * 
     * @default false
     */
    allowBots?: boolean
    token?: string

    /**
     * @deprecated Use `trackers: { invites: true }` instead.
     */
    useInviteSystem?: boolean

    disableConsoleErrors?: boolean

    /**
     * This will connect the client to Discord with the mobile status.
     * 
     * @default false
     */
    mobile?: boolean
    trackers?: ITrackers

    /**
     * @deprecated Does not work.
     */
    optionalGuildID?: boolean
    extensions?: ForgeExtension[]

    restrictions?: IRestrictions

    /**
     * Allows the bot to re-use messages that were edited to find possibly command calls.
     * If a number is passed, it's treated as the amount of milliseconds that can pass before
     * the message becomes completely unusable.
     * 
     * @default false
     */
    respondOnEdit?: number | boolean
}

export interface IForgeClientOptions extends Omit<IRawForgeClientOptions, "prefixes"> {
    prefixes: IExtendedCompilationResult[]
}

export class ForgeClient extends Client<true> {
    public declare options: (Omit<ClientOptions, "intents"> & { intents: IntentsBitField }) & IForgeClientOptions
    public readonly commands = new NativeCommandManager(this)
    public readonly applicationCommands = new ApplicationCommandManager(this)
    public readonly events = new EventManager(this)
    public readonly cooldowns = new CooldownManager(this)
    public readonly functions = new ForgeFunctionManager(this)
    public readonly threading = new ThreadManager(this)
    public readonly websockets = new Map<number, WebSocket>()
    public readonly timeouts = new Map<string, globalThis.NodeJS.Timeout>()
    public readonly intervals = new Map<string, globalThis.NodeJS.Timeout>()
    public readonly globalVariables: Record<string, string> = {}

    public readonly version = version;

    [x: PropertyKey]: unknown

    public constructor(options: IRawForgeClientOptions) {
        super({
            partials: [
                Partials.User,
                Partials.Channel,
                Partials.GuildMember,
                Partials.GuildScheduledEvent,
                Partials.Message,
                Partials.Reaction,
                Partials.ThreadMember,
                Partials.SoundboardSound,
            ],
            ...options,
        })

        this.#init(options)
    }

    #init(raw: IRawForgeClientOptions) {
        if (this.options.logLevel !== undefined) Logger.Priority = this.options.logLevel

        if (this.options.mobile) {
            Reflect.set(DefaultWebSocketManagerOptions.identifyProperties, "browser", "Discord iOS")
        }

        if (this.options.useInviteSystem) {
            this.options.trackers ??= {}
            this.options.trackers.invites = true
            Logger.deprecated(
                "ForgeClient#useInviteSystem is deprecated and will be removed in future versions, please use ForgeClient#trackers#invites instead."
            )
        }

        if (this.options.extensions?.length) {
            for (const ext of this.options.extensions)
                ext["validateAndInit"](this)
        }

        FunctionManager.loadNative()
        EventManager.loadNative()

        if (this.options.trackers) {
            if (this.options.trackers.invites) InviteTracker["init"](this)
            if (this.options.trackers.voice) VoiceTracker["init"](this)
        }

        if (this.options.functions) {
            this.functions.load(this.options.functions)
        }

        if (this.options.commands) {
            this.commands.load(this.options.commands)
        }

        if (this.options.events?.length) {
            this.events.load(NativeEventName, this.options.events)
        }

        // At last, load prefixes
        this.options.prefixes = raw.prefixes?.map((x) => Compiler.compile(x)) ?? []
    }

    public getExtension<B extends boolean>(
        name: string,
        required?: B
    ): B extends true ? ForgeExtension : ForgeExtension | null
    public getExtension<T extends ClassType, B extends boolean>(
        type: T,
        required?: B
    ): B extends true ? ClassInstance<T> : ClassInstance<T> | null
    public getExtension<T extends ClassType, B extends boolean>(
        type: T | string,
        required?: B
    ): B extends true ? ClassInstance<T> : ClassInstance<T> | null {
        const finder = this.options.extensions?.find((x) =>
            typeof type === "string"
                ? (x.name === type || x.constructor.name === type)
                : x instanceof type
        )
        if (!finder && required) {
            throw new ForgeError(
                null,
                ErrorType.ExtensionNotFound,
                typeof type === "string" ? type : type.constructor.name
            )
        }

        return (finder ?? null) as ClassInstance<T>
    }

    public get<T>(key: string) {
        return this[key] as T
    }

    public async getPrefix(msg: Message): Promise<string | null> {
        for (const raw of this.options.prefixes) {
            const resolved = await Interpreter.run({
                client: this,
                command: null,
                data: raw,
                obj: msg,
                redirectErrorsToConsole: true,
                doNotSend: true,
            })

            if (resolved !== null && (
                this.options.prefixCaseInsensitive
                    ? msg.content.toLowerCase().startsWith(resolved.toLowerCase())
                    : msg.content.startsWith(resolved)
            )) {
                return resolved
            }
        }

        return null
    }

    public canRespondToBots(cmd: BaseCommand<any>): boolean {
        return !!cmd.data.allowBots || (!!this.options.allowBots && cmd.data.allowBots === undefined)
    }

    /**
     * Returns all available command managers.
     */
    public get commandManagers() {
        const arr = new Array<BaseCommandManager<unknown>>(this.commands)

        if (this.options.extensions?.length) {
            for (const ext of this.options.extensions) {
                const manager = ext.getCommandManager()
                if (!manager) continue
                arr.push(manager)
            }
        }

        return arr
    }

    override async login(token?: string | undefined): Promise<string> {
        for (const ext of this.options.extensions ?? [])
            await ext["runLogin"](this)

        // Must run after the extension hooks, they can still register functions
        for (const manager of this.commandManagers) manager.toArray().forEach((x) => x.compiled)
        this.applicationCommands.toArray().forEach((x) => x.compiled)

        const str = await super.login(token ?? this.options.token)
        await this.applicationCommands.registerGlobal()
        return str
    }

    override async destroy() {
        for (const ext of [...(this.options.extensions ?? [])].reverse())
            await ext["runDestroy"](this)
        await super.destroy()
    }
}