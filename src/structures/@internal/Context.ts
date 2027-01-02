/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import {
    AnySelectMenuInteraction,
    ApplicationCommand,
    AutoModerationActionExecution,
    AutoModerationActionOptions,
    AutoModerationTriggerMetadataOptions,
    BaseChannel,
    BaseInteraction,
    ChatInputCommandInteraction,
    CollapsibleBuilder,
    CollapsibleItemBuilder,
    ContextMenuCommandInteraction,
    Emoji,
    Entitlement,
    Guild,
    GuildMember,
    GuildScheduledEventEntityMetadataOptions,
    GuildSearchMessagesOptions,
    Interaction,
    LabelBuilder,
    MediaGalleryBuilder,
    Message,
    MessageReaction,
    OverflowMenuBuilder,
    OverflowMenuGroupBuilder,
    OverwriteResolvable,
    Role,
    SectionBuilder,
    SoundboardSound,
    Sticker,
    Subscription,
    User,
    UserResolvable,
    VoiceBasedChannel,
} from "discord.js"
import { CompiledFunction, IExtendedCompiledFunctionField } from "./CompiledFunction"
import { Container, Sendable } from "./Container"
import { IArg, UnwrapArgs } from "./NativeFunction"
import { Return, ReturnType } from "./Return"
import { IRunnable } from "../../core/Interpreter"
import { ForgeError } from "../forge/ForgeError"
import { Logger } from "./Logger"
import { FormData, Headers } from "undici"
import contextNoop from "../../functions/contextNoop"

export type ExpectCallback<T extends [...IArg[]], Unwrap extends boolean> = (
    args: UnwrapArgs<T>
) => Promise<Return> | Return

export enum HTTPContentType {
    Json,
    Text
}

export interface IHttpOptions {
    body: string
    form?: FormData
    contentType?: HTTPContentType
    headers: Record<string, string>
    method: string
    response?: {
        headers?: Headers
        ping?: number
    }
}

export interface IAutomodRuleOptions {
    actions: AutoModerationActionOptions[]
    triggerMetadata?: AutoModerationTriggerMetadataOptions
    exemptRoles?: string[]
    exemptChannels?: string[]
}

export interface IScheduledEventOptions {
    channel?: VoiceBasedChannel
    entityMetadata?: GuildScheduledEventEntityMetadataOptions
}

export interface ILocalFunctionData {
    code: IExtendedCompiledFunctionField
    args: string[]
}

export interface IComponentOptions {
    section: SectionBuilder
    gallery: MediaGalleryBuilder
    label: LabelBuilder
    collapsible: {
        parent: CollapsibleBuilder
        item?: CollapsibleItemBuilder
    }
    overflow: {
        parent: OverflowMenuBuilder
        group?: OverflowMenuGroupBuilder
    }
}

export interface IInviteOptions {
    targetUsers: UserResolvable[]
}

export enum CalendarType {
    Buddhist = "buddhist",
    Chinese = "chinese",
    Coptic = "coptic",
    Dangi = "dangi",
    Ethioaa = "ethioaa",
    Ethiopic = "ethiopic",
    Gregory = "gregory",
    Hebrew = "hebrew",
    Indian = "indian",
    Islamic = "islamic",
    IslamicUmalqura = "islamic-umalqura",
    IslamicTbla = "islamic-tbla",
    IslamicCivil = "islamic-civil",
    IslamicRgsa = "islamic-rgsa",
    Iso8601 = "iso8601",
    Japanese = "japanese",
    Persian = "persian",
    Roc = "roc"
}

export type ClassType = new (...args: any[]) => any
export type ClassInstance<T> = T extends new (...args: any[]) => infer T ? T : never
export type FilterProperties<T> = {
    [P in keyof T as T[P] extends (...args: any[]) => any ? never : P]: T[P]
}

export interface IContextCache {
    member: GuildMember | null
    user: User | null
    guild: Guild | null
    channel: BaseChannel | null
    message: Message | null
    interaction: Interaction | null
    role: Role | null
    entitlement: Entitlement | null
    reaction: MessageReaction | null
    emoji: Emoji | null
    automod: AutoModerationActionExecution | null
    sticker: Sticker | null
    sound: SoundboardSound | null
    subscription: Subscription | null
    command: ApplicationCommand | null
}

export class Context {
    #cache: Partial<IContextCache> = {};

    [props: PropertyKey]: unknown

    executionTimestamp!: number
    http: Partial<IHttpOptions> = {}
    automodRule: Partial<IAutomodRuleOptions> = {}
    invite: Partial<IInviteOptions> = {}
    scheduledEvent: Partial<IScheduledEventOptions> = {}
    component: Partial<IComponentOptions> = {}
    messageSearch: GuildSearchMessagesOptions = {}
    timezone: string = "UTC"
    calendar?: CalendarType

    permissionOverwrites?: OverwriteResolvable[]

    #keywords: Record<string, unknown> = {}
    #environment: Record<string, unknown> = {}
    #localFunctions: Record<string, ILocalFunctionData> = {}

    private _reason?: string

    public container: Container

    public constructor(public readonly runtime: IRunnable) {
        if (runtime.environment) this.#environment = runtime.environment
        if (runtime.keywords) this.#keywords = runtime.keywords
        if (runtime.localFunctions) this.#localFunctions = runtime.localFunctions
        this.container = runtime.container ??= new Container()
    }

    public get client() {
        return this.runtime.client
    }

    public set obj(o: Sendable) {
        this.runtime.obj = o
        this.clearCache()
    }

    public set reason(str: string | undefined) {
        this._reason = str
    }

    public get reason() {
        const str = this._reason
        this._reason = undefined
        return str
    }

    public get cmd() {
        return this.runtime.command
    }

    public get obj() {
        return this.runtime.obj
    }

    public get args() {
        return this.runtime.args ?? []
    }

    public get states() {
        return this.runtime.states
    }

    public get automod() {
        return this.#cache.automod ??= this.obj instanceof AutoModerationActionExecution ? this.obj : null
    }

    public get entitlement() {
        return this.#cache.entitlement ??= this.obj instanceof Entitlement ? this.obj : null
    }

    public get subscription() {
        return this.#cache.subscription ??= this.obj instanceof Subscription ? this.obj : null
    }

    public get member() {
        return (this.#cache.member ??=
            this.obj instanceof GuildMember
                ? this.obj
                : "member" in this.obj && this.obj.member instanceof GuildMember
                    ? this.obj.member
                    : null)
    }

    public get emoji() {
        return (this.#cache.emoji ??= this.obj instanceof Emoji ? this.obj : null)
    }

    public get sticker() {
        return (this.#cache.sticker ??= this.obj instanceof Sticker ? this.obj : null)
    }

    public get sound() {
        return (this.#cache.sound ??= this.obj instanceof SoundboardSound ? this.obj : null)
    }

    public get role() {
        return (this.#cache.role ??= this.obj instanceof Role ? this.obj : null)
    }

    public get reaction() {
        return (this.#cache.reaction ??= this.obj instanceof MessageReaction ? this.obj : null)
    }

    public get interaction() {
        return (this.#cache.interaction ??= this.obj instanceof BaseInteraction ? this.obj as Interaction : null)
    }

    public get command() {
        return (this.#cache.command ??=
            this.interaction && "command" in this.interaction
                ? this.interaction.command
                : null)
    }

    public get message() {
        return (this.#cache.message ??=
            "message" in this.obj && this.obj.message
                ? (this.obj.message as Message)
                : this.obj instanceof Message
                    ? this.obj
                    : null)
    }

    public get user() {
        return (this.#cache.user ??=
            "user" in this.obj
                ? this.obj.user
                : "author" in this.obj
                    ? this.obj.author
                    : this.obj instanceof User
                        ? this.obj
                        : "member" in this.obj
                            ? this.obj.member?.user ?? null
                            : null)
    }

    public get guild() {
        return (this.#cache.guild ??=
            "guild" in this.obj
                ? (this.obj.guild as Guild)
                : this.obj instanceof Guild
                    ? this.obj
                    : "message" in this.obj
                        ? this.obj.message.guild
                        : null)
    }

    public get channel() {
        return (this.#cache.channel ??=
            "channel" in this.obj
                ? this.obj.channel?.partial
                    ? null
                    : this.obj.channel
                : this.obj instanceof BaseChannel
                    ? this.obj
                    : "message" in this.obj
                        ? (this.obj.message.channel as BaseChannel)
                        : null)
    }

    public async handle<Args extends [...IArg[]], Unwrap extends boolean>(
        fn: CompiledFunction<Args, Unwrap>,
        cb: ExpectCallback<Args, Unwrap>
    ): Promise<Return> {
        const unwrap = await fn["resolveArgs"](this)

        // If not success, return error.
        if (!unwrap.success) {
            return unwrap
        }

        // Call the callback.
        return cb(unwrap.value as UnwrapArgs<Args>)
    }

    public async alert(content: string) {
        if (this.runtime.redirectErrorsToConsole) {
            this.noop(content)
            if (!this.runtime.errorCode) return

            this.container.reset()
            const rt = await this.runtime.errorCode(this, content)
            if (rt.error) this.noop(rt.value)
            if (!rt.success) return

            this.container.content = rt.value as string
            return this.container.send(this.obj)
        }

        this.container.reset()
        return this.container.send(this.obj, content)
    }

    public handleNotSuccess(fn: CompiledFunction, rt: Return) {
        if (fn.data.silent)
            return false
        else if (rt.return && this.runtime.allowTopLevelReturn) {
            throw new Return(ReturnType.Return, rt.value as string)
        } else if (rt.return || rt.break || rt.continue) {
            const log = ":x: " + ReturnType[rt.type] + " statements are not allowed in outer scopes."
            this.alert(log).catch(Logger.error.bind(null, log))
        } else if (rt.error) {
            const err = rt.value as ForgeError
            this.alert(err.message).catch(Logger.error.bind(null, err))
        }

        return false
    }

    public clearHttpOptions() {
        this.http = {}
    }

    public clearAutomodRuleOptions() {
        this.automodRule = {}
    }

    public clearScheduledEventOptions() {
        this.scheduledEvent = {}
    }

    public clearInviteOptions() {
        this.invite = {}
    }

    public clearMessageSearchOptions() {
        this.messageSearch = {}
    }

    /**
     * Fetches all emojis of the application.
     * @param once Whether to fetch only when the collection is empty.
     */
    public async fetchApplicationEmojis(once?: boolean) {
        const { emojis } = this.client.application

        if (once && emojis.cache.size)
            return emojis.cache
        return await emojis.fetch().catch(this.noop)
    }

    public traverseDeleteEnvironmentKey(...keys: string[]) {
        let data = this.#environment
        for (const key of keys.slice(0, -1)) {
            if (!Object.hasOwn(data, key))
                return false
            data = data[key] as Record<string, unknown>
            if (typeof data !== "object" || data === null)
                return false
        }

        const key = keys.at(-1)
        if (key === undefined)
            return false

        if (Array.isArray(data)) {
            const index = key.trim() ? Number(key) : NaN
            return Number.isInteger(index) && (index >= -data.length) && (data.splice(index, 1).length > 0)
        }
        return Object.hasOwn(data, key) && delete data[key]
    }

    public traverseAddEnvironmentKey(value: unknown, ...keys: string[]) {
        let data = this.#environment
        for (const key of keys.slice(0, -1)) {
            if (!Object.hasOwn(data, key))
                return false
            data = data[key] as Record<string, unknown>
            if (typeof data !== "object" || data === null)
                return false
        }

        const lastKey = keys.at(-1)
        if (lastKey === undefined || lastKey === "__proto__")
            return false

        data[lastKey] = value
        return true
    }

    public static traverseGetValue(previous: object, ...args: string[]) {
        if (!previous)
            return previous

        for (let i = 0, len = args.length; i < len; i++) {
            const key = args[i]
            if (key in Object.prototype && !Object.hasOwn(previous, key)) return
            previous = previous[key as keyof typeof previous]
            if (typeof previous !== "object" || previous === null) break
        }

        return previous
    }

    public setEnvironmentKey(name: string, value: unknown) {
        return (this.#environment[name] = value)
    }

    public deleteEnvironmentKey(name: string) {
        return delete this.#environment[name]
    }

    public getEnvironmentKey(...args: string[]) {
        return Context.traverseGetValue(this.#environment, ...args)
    }

    public getKeyword(name: string) {
        return Object.hasOwn(this.#keywords, name) ? this.#keywords[name] : undefined
    }

    public deleteKeyword(name: string) {
        return delete this.#keywords[name]
    }

    public setKeyword(name: string, value: unknown) {
        return (this.#keywords[name] = value)
    }

    public hasKeyword(name: string) {
        return Object.hasOwn(this.#keywords, name)
    }

    public getLocalFunction(name: string) {
        return Object.hasOwn(this.#localFunctions, name) ? this.#localFunctions[name] : undefined
    }

    public deleteLocalFunction(name: string) {
        return delete this.#localFunctions[name]
    }

    public setLocalFunction(name: string, data: ILocalFunctionData) {
        return (this.#localFunctions[name] = data)
    }

    public clearKeywords() {
        this.#keywords = {}
    }

    public clearEnvironment() {
        this.#environment = {}
    }

    public isSelectMenu(): this is this & { get interaction(): AnySelectMenuInteraction } {
        return !!this.interaction && this.interaction.isAnySelectMenu()
    }

    public isContextCommand(): this is this & { get interaction(): ContextMenuCommandInteraction } {
        return !!this.interaction && this.interaction.isContextMenuCommand()
    }

    public isCommand(): this is this & { get interaction(): ChatInputCommandInteraction } {
        return !!this.interaction && this.interaction.isChatInputCommand()
    }

    public getEnvironmentInstance<T extends ClassType>(type: T, ...keys: string[]) {
        const got = this.getEnvironmentKey(...keys)
        return (got && got instanceof type ? got : null) as ClassInstance<T> | null
    }

    public hasInstance<K extends string, V extends ClassType>(key: K, type: V): this is this & { [P in keyof { bro: boolean } as K]: ClassInstance<V> } {
        return this[key] !== undefined && this[key] instanceof type
    }

    public get<T>(key: PropertyKey) {
        return this[key] as T
    }

    public hasDisabledConsoleErrors() {
        return this.runtime.disableConsoleErrors || (this.runtime.disableConsoleErrors === undefined && this.cmd?.hasDisabledConsoleErrors(this.client))
    }

    public getInstance<K extends string, T extends ClassType>(key: K, type: T) {
        if (this.hasInstance(key, type))
            return this[key]
        return null
    }

    private error() {
        throw null
    }

    public get getExtension() {
        return this.client.getExtension.bind(this.client)
    }

    public cloneEmpty() {
        return new Context({ ...this.runtime })
    }

    /**
     * Clones keywords, environment vars, and local functions.
     * @returns 
     */
    public clone(props?: Partial<IRunnable>, syncVars = false) {
        const empty = this.cloneEmpty()

        empty.#keywords = syncVars ? this.#keywords : { ...this.#keywords }
        empty.#environment = syncVars ? this.#environment : { ...this.#environment }
        empty.#localFunctions = syncVars ? this.#localFunctions : { ...this.#localFunctions }

        if (props) {
            const keys = Object.keys(props)
            for (let i = 0, len = keys.length; i < len; i++) {
                const key = keys[i]
                Reflect.set(empty.runtime, key, props[key as keyof IRunnable])
            }
        }

        return empty
    }

    public cloneRuntime(): IRunnable {
        this.runtime.keywords = this.#keywords
        this.runtime.environment = this.#environment
        this.runtime.localFunctions = this.#localFunctions
        return this.runtime
    }

    private clearCache() {
        this.#cache = {}
    }

    public get noop() {
        return contextNoop.bind(this)
    }
}