import type { GatewayIntentsString } from "discord.js";
import type { ForgeClient } from "../../core";
import { BaseCommandManager } from "../../managers";
export declare abstract class ForgeExtension {
    private _commands?;
    private _initializing?;
    /**
     * The package name of this extension, e.g. `forge.db`.
     */
    abstract name: string;
    /**
     * The display name of this extension, e.g. `ForgeDB`.
     */
    abstract displayName: string;
    /**
     * The short description of this extension.
     */
    abstract description: string;
    /**
     * The current version of this extension.
     */
    abstract version: string;
    /**
     * The ForgeScript versions this extension works with.
     * Supports exact versions and range specifiers (`^`, `~`, `>=` or `*`).
     */
    targetVersions?: string[];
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
    requiredExtensions?: string[] | Record<string, string>;
    /**
     * The gateway intents this extension requires.
     */
    requiredIntents?: GatewayIntentsString[];
    abstract init(client: ForgeClient): void | Promise<void>;
    /**
     * Awaited before the client connects to Discord.
     */
    onLogin?(client: ForgeClient): void | Promise<void>;
    /**
     * Awaited before the client is destroyed.
     */
    onDestroy?(client: ForgeClient): void | Promise<void>;
    /**
     * The names of required extensions, without version ranges.
     */
    get requiredExtensionNames(): string[];
    /**
     * The custom {@link Logger} for this extension.
     */
    protected get logger(): {
        info: (...args: unknown[]) => void;
        warn: (...args: unknown[]) => void;
        error: (...args: unknown[]) => void;
        debug: (...args: unknown[]) => void;
        deprecated: (...args: unknown[]) => void;
    };
    protected validateAndInit(client: ForgeClient): void;
    protected runLogin(client: ForgeClient): Promise<void>;
    protected runDestroy(client: ForgeClient): Promise<void>;
    protected load(path: string): void;
    getCommandManager(): BaseCommandManager<unknown> | ((string extends infer T ? T extends string ? T extends keyof this ? this[T] : any : never : never) & BaseCommandManager<any>) | null;
    private _validate;
    private _loaded;
    private _failed;
}
//# sourceMappingURL=ForgeExtension.d.ts.map