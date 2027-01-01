import { ClientOptions, Client, IntentsBitField, Message } from "discord.js";
import { NativeCommandManager, EventManager, CooldownManager, ForgeFunctionManager, ApplicationCommandManager, ThreadManager, BaseCommandManager } from "../managers";
import { CommandType, LogPriority, ForgeExtension, ClassType, ClassInstance, BaseCommand } from "../structures";
import type { WebSocket } from "ws";
import { type IExtendedCompilationResult } from ".";
export interface ITrackers {
    invites?: boolean;
    voice?: boolean;
}
export interface IRestrictions {
    guildIDs?: string[];
    userIDs?: string[];
}
export interface IRawForgeClientOptions extends ClientOptions {
    /**
     * Specifies a folder (path) to load all commands from it.
     */
    commands?: string;
    /**
     * The discord.js events the bot will listen to.
     */
    events?: CommandType[];
    /**
     * The prefixes the bot will act upon for command messages.
     */
    prefixes?: string[];
    /**
     * Whether prefixes should be case-insensitive, this only affects letters.
     *
     * @default false
     */
    prefixCaseInsensitive?: boolean;
    /**
     * Specifies the logs to be received.
     *
     * @default LogPriority.Medium
     */
    logLevel?: LogPriority;
    /**
     * Specifies a folder (path) to load all custom functions from it.
     */
    functions?: string;
    /**
     * Allows the bot to execute events triggered by other bots (and itself).
     *
     * @default false
     */
    allowBots?: boolean;
    token?: string;
    /**
     * @deprecated Use `trackers: { invites: true }` instead.
     */
    useInviteSystem?: boolean;
    disableConsoleErrors?: boolean;
    /**
     * This will connect the client to Discord with the mobile status.
     *
     * @default false
     */
    mobile?: boolean;
    trackers?: ITrackers;
    /**
     * @deprecated Does not work.
     */
    optionalGuildID?: boolean;
    extensions?: ForgeExtension[];
    restrictions?: IRestrictions;
    /**
     * Allows the bot to re-use messages that were edited to find possibly command calls.
     * If a number is passed, it's treated as the amount of milliseconds that can pass before
     * the message becomes completely unusable.
     *
     * @default false
     */
    respondOnEdit?: number | boolean;
}
export interface IForgeClientOptions extends Omit<IRawForgeClientOptions, "prefixes"> {
    prefixes: IExtendedCompilationResult[];
}
export declare class ForgeClient extends Client<true> {
    #private;
    options: (Omit<ClientOptions, "intents"> & {
        intents: IntentsBitField;
    }) & IForgeClientOptions;
    readonly commands: NativeCommandManager;
    readonly applicationCommands: ApplicationCommandManager;
    readonly events: EventManager;
    readonly cooldowns: CooldownManager;
    readonly functions: ForgeFunctionManager;
    readonly threading: ThreadManager;
    readonly websockets: Map<number, WebSocket>;
    readonly timeouts: Map<string, NodeJS.Timeout>;
    readonly intervals: Map<string, NodeJS.Timeout>;
    readonly globalVariables: Record<string, string>;
    readonly version: string;
    [x: PropertyKey]: unknown;
    constructor(options: IRawForgeClientOptions);
    getExtension<B extends boolean>(name: string, required?: B): B extends true ? ForgeExtension : ForgeExtension | null;
    getExtension<T extends ClassType, B extends boolean>(type: T | string, required?: B): B extends true ? ClassInstance<T> : ClassInstance<T> | null;
    get<T>(key: string): T;
    getPrefix(msg: Message): Promise<string | null>;
    canRespondToBots(cmd: BaseCommand<any>): boolean;
    /**
     * Returns all available command managers.
     */
    get commandManagers(): BaseCommandManager<unknown>[];
    login(token?: string | undefined): Promise<string>;
    destroy(): Promise<void>;
}
//# sourceMappingURL=ForgeClient.d.ts.map