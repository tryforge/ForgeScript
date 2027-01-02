import { ArgType, type IArg, type NativeFunction, type UnwrapArgs } from "./NativeFunction";
import type { ICompiledFunction, ICompiledFunctionConditionField, ICompiledFunctionField } from "../../core";
import type { Context } from "./Context";
import { ErrorType, type GetErrorArgs } from "../forge/ForgeError";
import { Return, ReturnType, type ReturnValue } from "./Return";
export type ExtendedField = IExtendedCompiledFunctionField | IExtendedCompiledFunctionConditionField;
export type ResolveFields<B extends boolean | undefined> = B extends true ? ExtendedField[] : B extends false ? ExtendedField[] | null : null;
export interface IExtendedCompiledFunction<B extends boolean | undefined = boolean | undefined> extends Omit<ICompiledFunction, "fields"> {
    fields: ResolveFields<B>;
}
export interface IExtendedCompiledFunctionConditionField extends Omit<ICompiledFunctionConditionField, "rhs" | "lhs"> {
    lhs: IExtendedCompiledFunctionField;
    rhs?: IExtendedCompiledFunctionField;
}
export interface IExtendedCompiledFunctionField extends Omit<ICompiledFunctionField, "functions"> {
    functions: CompiledFunction[];
    resolveArg?: (ctx: Context, arg: IArg, value: string, ref: Array<unknown>) => unknown | Promise<unknown>;
}
export interface IMultipleArgResolve<T extends [...IArg[]], X extends [...number[]], Brackets extends boolean | undefined = undefined> {
    args: {
        [P in keyof X]: UnwrapArgs<T, Brackets>[X[P]];
    };
    return: Return;
}
export declare class CompiledFunction<T extends [...IArg[]] = IArg[], Unwrap extends boolean = boolean, Brackets extends boolean | undefined = boolean | undefined> {
    static readonly OverwriteSymbolMapping: {
        "/": null;
        "+": boolean;
        "-": boolean;
    };
    static readonly IdRegex: RegExp;
    static readonly URLRegex: RegExp;
    static readonly CDNIdRegex: RegExp;
    readonly data: IExtendedCompiledFunction<Brackets>;
    readonly fn: NativeFunction<T, Unwrap, Brackets>;
    constructor(raw: ICompiledFunction);
    displayField(i: number): string | null;
    get display(): string;
    /**
     * Resolves fields of a function.
     */
    protected resolveArgs(ctx: Context): Promise<Return>;
    protected resolveMultipleArgs<X extends [...number[]]>(ctx: Context, ...indexes: [...X]): Promise<IMultipleArgResolve<T, X, Brackets>>;
    /**
     * Does not account for condition fields.
     */
    protected resolveUnhandledArg(ctx: Context, i: number, ref?: any[]): Promise<Return>;
    protected resolveCondition(ctx: Context, field: IExtendedCompiledFunctionConditionField): Promise<Return<ReturnType>>;
    protected resolveCode(ctx: Context, { resolve: resolver, functions }?: Partial<Omit<IExtendedCompiledFunctionField, "value">>): Promise<Return>;
    private argTypeRejection;
    private resolveNumber;
    private resolveBigInt;
    private resolveColor;
    private resolvePermission;
    private resolveString;
    private get resolveUnknown();
    private resolveTime;
    private resolveEnum;
    private resolveBoolean;
    private resolveMessage;
    private resolveChannel;
    private resolveTextChannel;
    private resolveGuild;
    private resolveJson;
    private resolveApplicationCommand;
    private resolveUser;
    private resolveRoleOrUser;
    private resolveGuildEmoji;
    private resolveApplicationEmoji;
    private resolveEmoji;
    private resolveForumTag;
    private resolveSticker;
    private resolveAttachment;
    private resolveFile;
    private resolveMember;
    private resolveAutomodRule;
    private resolveScheduledEvent;
    private resolveSoundboardSound;
    private resolveStageInstance;
    private resolveReaction;
    private resolveURL;
    private resolveInvite;
    private resolveWebhook;
    private resolveTemplate;
    private resolveOverwritePermission;
    private resolveRole;
    private resolveDate;
    private resolvePointer;
    private resolveArg;
    get hasFields(): boolean;
    hasField(i: number): boolean;
    error(err: Error): Return<ReturnType.Error>;
    error<T extends ErrorType>(type: T, ...args: GetErrorArgs<T>): Return<ReturnType.Error>;
    customError(msg: string): Return<ReturnType.Error>;
    execute(ctx: Context): Promise<Return>;
    protected isValidReturnType(rt: Return): rt is Return<ReturnType.Success>;
    protected fail(ctx: Context, code?: IExtendedCompiledFunctionField): Promise<Return<ReturnType>>;
    static toResolveArgString(type: ArgType): "resolveUnknown" | "resolveURL" | "resolveString" | "resolveBigInt" | "resolveTextChannel" | "resolveOverwritePermission" | "resolveNumber" | "resolveUser" | "resolveDate" | "resolveGuild" | "resolveRoleOrUser" | "resolveInvite" | "resolvePermission" | "resolveJson" | "resolveColor" | "resolveEnum" | "resolveForumTag" | "resolveEmoji" | "resolveGuildEmoji" | "resolveBoolean" | "resolveAttachment" | "resolveReaction" | "resolveMessage" | "resolveChannel" | "resolveRole" | "resolveWebhook" | "resolveSticker" | "resolveTime" | "resolveMember" | "resolveApplicationEmoji" | "resolveAutomodRule" | "resolveScheduledEvent" | "resolveStageInstance" | "resolveSoundboardSound" | "resolveTemplate" | "resolveApplicationCommand" | "resolveFile";
    getFunction(fieldIndex: number, ref: NativeFunction<any, any, any>): CompiledFunction | undefined;
    getFunctions(fieldIndex: number, ref: NativeFunction<any, any, any>): CompiledFunction<IArg<ArgType, boolean, boolean, import("./NativeFunction").EnumLike<any>>[], boolean, boolean | undefined>[];
    return(value: ReturnValue<ReturnType.Return>): Return<ReturnType.Return>;
    stop(): Return<ReturnType.Stop>;
    break(): Return<ReturnType.Break>;
    continue(): Return<ReturnType.Continue>;
    successJSON(value: ReturnValue<ReturnType.Success>): Return<ReturnType.Success>;
    successFormatted(value: ReturnValue<ReturnType.Success>): Return<ReturnType.Success>;
    unsafeSuccess(value?: ReturnValue<ReturnType.Success>): Return<ReturnType.Success>;
    success(value?: ReturnValue<ReturnType.Success>): Return<ReturnType.Success>;
}
//# sourceMappingURL=CompiledFunction.d.ts.map