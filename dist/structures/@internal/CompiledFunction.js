"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompiledFunction = void 0;
const fs_1 = require("fs");
const util_1 = require("util");
const discord_js_1 = require("discord.js");
const NativeFunction_1 = require("./NativeFunction");
const constants_1 = require("../../constants");
const managers_1 = require("../../managers");
const ForgeError_1 = require("../forge/ForgeError");
const Return_1 = require("./Return");
const hex_1 = require("../../functions/hex");
const parseJSON_1 = __importDefault(require("../../functions/parseJSON"));
class CompiledFunction {
    static OverwriteSymbolMapping = {
        "/": null,
        "+": true,
        "-": false,
    };
    static IdRegex = /^(\d{16,23})$/;
    static URLRegex = /^http?s:\/\//;
    static CDNIdRegex = /https?:\/\/cdn.discordapp.com\/(emojis|stickers)\/(\d+)/;
    data;
    fn;
    constructor(raw) {
        this.fn = managers_1.FunctionManager.get(raw.name);
        this.data = {
            ...raw,
            fields: raw.fields?.map((x) => !("op" in x)
                ? {
                    ...x,
                    functions: x.functions.map((x) => new CompiledFunction(x)),
                }
                : {
                    ...x,
                    lhs: {
                        ...x.lhs,
                        functions: x.lhs.functions.map((x) => new CompiledFunction(x)),
                    },
                    rhs: x.rhs
                        ? {
                            ...x.rhs,
                            functions: x.rhs.functions.map((x) => new CompiledFunction(x)),
                        }
                        : undefined,
                }) ?? null,
        };
    }
    displayField(i) {
        const field = this.data.fields?.[i];
        if (!field)
            return null;
        if ("op" in field) {
            if (field.rhs) {
                return `${field.lhs.resolve(field.lhs.functions.map((x) => x.display))}${field.op}${field.rhs.resolve(field.rhs.functions.map((x) => x.display))}`;
            }
            else
                return field.lhs.resolve(field.lhs.functions.map((x) => x.display));
        }
        return field.resolve(field.functions.map((x) => x.display));
    }
    get display() {
        if (this.data.fields === null)
            return this.data.name;
        else {
            const args = new Array();
            for (let i = 0, len = this.data.fields.length; i < len; i++) {
                const field = this.displayField(i);
                if (field)
                    args.push(field);
            }
            return `${this.data.name}[${args.join(";")}]`;
        }
    }
    /**
     * Resolves fields of a function.
     */
    async resolveArgs(ctx) {
        const args = new Array(this.fn.data.args?.length ?? 0);
        if (!this.fn.data.args?.length || (this.fn.data.brackets === false && !this.hasFields))
            return this.unsafeSuccess(args);
        for (let i = 0, len = this.fn.data.args.length; i < len; i++) {
            const rt = await this.resolveUnhandledArg(ctx, i, args);
            if (!this.isValidReturnType(rt))
                return rt;
            args[i] = rt.value;
        }
        return this.unsafeSuccess(args);
    }
    async resolveMultipleArgs(ctx, ...indexes) {
        const args = new Array(indexes.length);
        for (let i = 0, len = indexes.length; i < len; i++) {
            const index = indexes[i];
            const arg = await this.resolveUnhandledArg(ctx, index, args);
            if (!this.isValidReturnType(arg))
                return {
                    args,
                    return: arg,
                };
            args[i] = arg.value;
        }
        return {
            args,
            return: this.unsafeSuccess(),
        };
    }
    /**
     * Does not account for condition fields.
     */
    async resolveUnhandledArg(ctx, i, ref = []) {
        const arg = this.fn.data.args[i];
        if (!arg.rest) {
            // Assertion because condition fields should never be executed with unwraps.
            const field = this.data.fields?.[i];
            const resolved = await this.resolveCode(ctx, field);
            if (!this.isValidReturnType(resolved))
                return resolved;
            const val = await this.resolveArg(ctx, arg, field, resolved.value, ref);
            if (!this.isValidReturnType(val))
                return val;
            return this.unsafeSuccess(val.value);
        }
        else {
            const fields = this.data.fields?.slice(i);
            const values = new Array();
            if (!fields?.length) {
                if (arg.required)
                    return this.error(ForgeError_1.ErrorType.MissingArg, this.data.name, arg.name);
                return this.unsafeSuccess(values);
            }
            for (let x = 0, len = fields.length; x < len; x++) {
                // Assertion because condition fields should never be executed with unwraps.
                const field = fields[x];
                const resolved = await this.resolveCode(ctx, field);
                if (!this.isValidReturnType(resolved))
                    return resolved;
                const val = await this.resolveArg(ctx, arg, field, resolved.value, ref);
                if (!this.isValidReturnType(val))
                    return val;
                values[x] = val.value;
            }
            return this.unsafeSuccess(values);
        }
    }
    async resolveCondition(ctx, field) {
        const lhs = await this.resolveCode(ctx, field.lhs);
        if (!this.isValidReturnType(lhs))
            return lhs;
        if (field.rhs === undefined) {
            return this.unsafeSuccess(field.resolve(lhs.value, null));
        }
        const rhs = await this.resolveCode(ctx, field.rhs);
        if (!this.isValidReturnType(rhs))
            return rhs;
        return this.unsafeSuccess(field.resolve(lhs.value, rhs.value));
    }
    async resolveCode(ctx, { resolve: resolver, functions } = {}) {
        if (!resolver || !functions)
            return this.unsafeSuccess(null);
        const args = new Array(functions.length);
        if (functions.length === 0)
            return this.unsafeSuccess(resolver(args));
        for (let i = 0, len = functions.length; i < len; i++) {
            const fn = functions[i];
            const rt = await fn.execute(ctx);
            if (!this.isValidReturnType(rt))
                return rt;
            args[i] = rt.value;
        }
        return this.unsafeSuccess(resolver(args));
    }
    argTypeRejection(arg, value) {
        return this.error(ForgeError_1.ErrorType.InvalidArgType, `${value}`, arg.name, NativeFunction_1.ArgType[arg.type]);
    }
    resolveNumber(ctx, arg, str, ref) {
        const value = Number(str);
        if (isNaN(value))
            return;
        return value;
    }
    resolveBigInt(ctx, arg, str, ref) {
        try {
            return BigInt(str);
        }
        catch {
            return;
        }
    }
    resolveColor(ctx, arg, str, ref) {
        return (0, hex_1.resolveColor)(str);
    }
    resolvePermission(ctx, arg, str, ref) {
        if (!Object.hasOwn(discord_js_1.PermissionFlagsBits, str))
            return;
        return str;
    }
    resolveString(ctx, arg, str, ref) {
        return str;
    }
    get resolveUnknown() {
        return this.resolveString.bind(this);
    }
    resolveTime(ctx, arg, str, ref) {
        try {
            return !isNaN(Number(str)) ? Number(str) : constants_1.TimeParser.parseToMS(str);
        }
        catch {
            return;
        }
    }
    resolveEnum(ctx, arg, str, ref) {
        if (!Object.hasOwn(arg.enum, str))
            return;
        const value = arg.enum[str];
        return typeof value === "string" && typeof arg.enum[value] === "number" ? arg.enum[value] : value;
    }
    resolveBoolean(ctx, arg, str, ref) {
        return str === "true" ? true : str === "false" ? false : undefined;
    }
    resolveMessage(ctx, arg, str, ref) {
        if (!CompiledFunction.IdRegex.test(str))
            return;
        const ch = this.resolvePointer(arg, ref, ctx.channel);
        return ch?.messages?.fetch(str).catch(ctx.noop);
    }
    resolveChannel(ctx, arg, str, ref) {
        if (!CompiledFunction.IdRegex.test(str))
            return;
        if (arg.pointer !== undefined)
            return this.resolvePointer(arg, ref, ctx.guild)?.channels.fetch(str).catch(ctx.noop);
        return ctx.client.channels.fetch(str).catch(ctx.noop);
    }
    async resolveTextChannel(ctx, arg, str, ref) {
        const ch = await this.resolveChannel(ctx, arg, str, ref);
        if (!ch || !("messages" in ch))
            return;
        return ch;
    }
    resolveGuild(ctx, arg, str, ref) {
        return ctx.client.guilds.cache.get(str);
    }
    resolveJson(ctx, arg, str, ref) {
        return (0, parseJSON_1.default)(str, false);
    }
    resolveApplicationCommand(ctx, arg, str, ref) {
        if (!CompiledFunction.IdRegex.test(str))
            return;
        return ctx.client.application.commands.fetch(str).catch(ctx.noop);
    }
    resolveUser(ctx, arg, str, ref) {
        if (!CompiledFunction.IdRegex.test(str))
            return;
        return ctx.client.users.fetch(str).catch(ctx.noop);
    }
    resolveRoleOrUser(ctx, arg, str, ref) {
        if (!CompiledFunction.IdRegex.test(str))
            return;
        return this.resolveRole(ctx, arg, str, ref) ?? this.resolveUser(ctx, arg, str, ref);
    }
    resolveGuildEmoji(ctx, arg, str, ref) {
        const id = CompiledFunction.CDNIdRegex.exec(str)?.[2] ?? (0, discord_js_1.parseEmoji)(str)?.id ?? str;
        const emojis = arg.pointer === undefined
            ? ctx.client.emojis.cache
            : this.resolvePointer(arg, ref, ctx.guild)?.emojis.cache;
        return emojis?.get(id);
    }
    resolveApplicationEmoji(ctx, arg, str, ref) {
        const fromUrl = CompiledFunction.CDNIdRegex.exec(str);
        if (fromUrl !== null)
            return ctx.client.application.emojis.fetch(fromUrl[2]).catch(ctx.noop);
        const parsed = (0, discord_js_1.parseEmoji)(str);
        const id = parsed?.id ?? str;
        if (!CompiledFunction.IdRegex.test(id))
            return;
        return ctx.client.application.emojis.fetch(id).catch(ctx.noop);
    }
    resolveEmoji(ctx, arg, str, ref) {
        const fromUrl = CompiledFunction.CDNIdRegex.exec(str);
        if (fromUrl !== null)
            return this.resolveGuildEmoji(ctx, arg, fromUrl[2], ref) ?? this.resolveApplicationEmoji(ctx, arg, fromUrl[2], ref);
        const parsed = (0, discord_js_1.parseEmoji)(str);
        const id = parsed?.id ?? str;
        if (!CompiledFunction.IdRegex.test(id))
            return;
        return this.resolveGuildEmoji(ctx, arg, id, ref) ?? this.resolveApplicationEmoji(ctx, arg, id, ref);
    }
    resolveForumTag(ctx, arg, str, ref) {
        return this.resolvePointer(arg, ref, ctx.channel)?.availableTags.find((x) => x.id === str);
    }
    resolveSticker(ctx, arg, str, ref) {
        const id = CompiledFunction.CDNIdRegex.exec(str)?.[2] ?? str;
        if (!CompiledFunction.IdRegex.test(id))
            return;
        if (arg.pointer !== undefined)
            return this.resolvePointer(arg, ref, ctx.guild)?.stickers.fetch(id).catch(ctx.noop);
        return ctx.client.fetchSticker(id).catch(ctx.noop);
    }
    async resolveAttachment(ctx, arg, str, ref) {
        const splits = str.split(/(\\\\|\/)/);
        if (CompiledFunction.URLRegex.test(str)) {
            const name = splits[splits.length - 1] ?? splits[splits.length - 2];
            const buffer = await fetch(str).then((x) => x.arrayBuffer());
            return new discord_js_1.AttachmentBuilder(Buffer.from(buffer), { name });
        }
        const exists = (0, fs_1.existsSync)(str);
        const name = exists ? splits[splits.length - 1] ?? splits[splits.length - 2] : undefined;
        return new discord_js_1.AttachmentBuilder(exists ? str : Buffer.from(str, "utf-8"), { name });
    }
    resolveMember(ctx, arg, str, ref) {
        if (!CompiledFunction.IdRegex.test(str))
            return;
        return this.resolvePointer(arg, ref, ctx.guild)?.members.fetch(str).catch(ctx.noop);
    }
    resolveAutomodRule(ctx, arg, str, ref) {
        if (!CompiledFunction.IdRegex.test(str))
            return;
        return this.resolvePointer(arg, ref, ctx.guild)?.autoModerationRules.fetch(str).catch(ctx.noop);
    }
    resolveScheduledEvent(ctx, arg, str, ref) {
        if (!CompiledFunction.IdRegex.test(str))
            return;
        return this.resolvePointer(arg, ref, ctx.guild)?.scheduledEvents.fetch(str).catch(ctx.noop);
    }
    resolveSoundboardSound(ctx, arg, str, ref) {
        if (!CompiledFunction.IdRegex.test(str))
            return;
        return this.resolvePointer(arg, ref, ctx.guild)?.soundboardSounds.fetch(str).catch(ctx.noop);
    }
    resolveStageInstance(ctx, arg, str, ref) {
        if (!CompiledFunction.IdRegex.test(str))
            return;
        const chan = ctx.client.channels.cache.get(str);
        const data = chan instanceof discord_js_1.StageChannel ? chan.stageInstance : this.resolvePointer(arg, ref, ctx.guild)?.stageInstances;
        const instance = data instanceof discord_js_1.StageInstance ? data : data?.cache.get(str);
        if (!instance)
            return;
        return instance;
    }
    async resolveReaction(ctx, arg, str, ref) {
        const parsed = (0, discord_js_1.parseEmoji)(str);
        if (!parsed)
            return;
        const identifier = parsed.id ?? parsed.name;
        return (await this.resolvePointer(arg, ref, ctx.message)?.fetch().catch(ctx.noop))?.reactions.cache.get(identifier);
    }
    resolveURL(ctx, arg, str, ref) {
        if (!CompiledFunction.URLRegex.test(str)) {
            const em = (0, discord_js_1.parseEmoji)(str);
            if (em !== null)
                return `https://cdn.discordapp.com/emojis/${em.id}.${em.animated ? "gif" : "png"}?size=128&quality=lossless`;
            return;
        }
        return str;
    }
    resolveInvite(ctx, arg, str, ref) {
        const guild = this.resolvePointer(arg, ref);
        if (guild)
            return guild.invites.fetch(str).catch(ctx.noop);
        return ctx.client.fetchInvite(str).catch(ctx.noop);
    }
    resolveWebhook(ctx, arg, str, ref) {
        if (!CompiledFunction.IdRegex.test(str))
            return;
        return ctx.client.fetchWebhook(str).catch(ctx.noop);
    }
    resolveTemplate(ctx, arg, str, ref) {
        return ctx.client.fetchGuildTemplate(str).catch(ctx.noop);
    }
    resolveOverwritePermission(ctx, arg, str, ref) {
        const symbol = str[0];
        if (!(symbol in CompiledFunction.OverwriteSymbolMapping))
            return;
        const perm = str.slice(1);
        if (!Object.hasOwn(discord_js_1.PermissionFlagsBits, perm))
            return;
        return {
            permission: perm,
            value: CompiledFunction.OverwriteSymbolMapping[symbol],
        };
    }
    resolveRole(ctx, arg, str, ref) {
        return this.resolvePointer(arg, ref, ctx.guild)?.roles.cache.get(str);
    }
    resolveDate(ctx, arg, str, ref) {
        return new Date(isNaN(Number(str)) ? str : Number(str));
    }
    resolvePointer(arg, ref, fallback) {
        const ptr = ref[arg.pointer] ?? fallback;
        return arg.pointerProperty ? ptr?.[arg.pointerProperty] : ptr;
    }
    async resolveArg(ctx, arg, field, value, ref) {
        const strValue = `${value}`;
        if (!arg.required && !value) {
            if (arg.type === NativeFunction_1.ArgType.String || arg.type === NativeFunction_1.ArgType.Unknown)
                return this.unsafeSuccess(value);
            return this.unsafeSuccess(null);
        }
        if (field !== undefined) {
            field.resolveArg ??= this[CompiledFunction.toResolveArgString(arg.type)].bind(this);
            value = field.resolveArg?.(ctx, arg, strValue, ref);
            if (value instanceof Promise)
                value = await value;
        }
        if (value === undefined)
            return this.argTypeRejection(arg, strValue);
        if (value === null && arg.required) {
            return this.error(ForgeError_1.ErrorType.MissingArg, this.data.name, arg.name);
        }
        if (arg.check !== undefined && !arg.check(value))
            return this.argTypeRejection(arg, strValue);
        return this.unsafeSuccess(value ?? null);
    }
    get hasFields() {
        return this.data.fields !== null;
    }
    hasField(i) {
        return this.data.fields?.[i] != null;
    }
    error(type, ...args) {
        if (type instanceof Error)
            return new Return_1.Return(Return_1.ReturnType.Error, type);
        return new Return_1.Return(Return_1.ReturnType.Error, new ForgeError_1.ForgeError(this, type, ...args));
    }
    customError(msg) {
        return this.error(ForgeError_1.ErrorType.Custom, msg);
    }
    async execute(ctx) {
        // @ts-ignore
        if (!this.fn.data.unwrap)
            return this.fn.data.execute.call(this, ctx);
        const args = await this.resolveArgs(ctx);
        if (!this.isValidReturnType(args))
            return args;
        // @ts-ignore
        return this.fn.data.execute.call(this, ctx, args.value ?? []);
    }
    isValidReturnType(rt) {
        return rt.success;
    }
    async fail(ctx, code) {
        if (code) {
            const resolved = await this.resolveCode(ctx, code);
            if (!this.isValidReturnType(resolved))
                return resolved;
            ctx.container.content = resolved.value;
            await ctx.container.send(ctx.obj);
        }
        return this.stop();
    }
    static toResolveArgString(type) {
        return `resolve${NativeFunction_1.ArgType[type]}`;
    }
    getFunction(fieldIndex, ref) {
        return this.getFunctions(fieldIndex, ref)?.[0];
    }
    getFunctions(fieldIndex, ref) {
        return this.hasFields
            ? this.data.fields[fieldIndex].functions.filter((x) => x.data.name === ref.name)
            : new Array();
    }
    return(value) {
        return new Return_1.Return(Return_1.ReturnType.Return, value);
    }
    stop() {
        return new Return_1.Return(Return_1.ReturnType.Stop, null);
    }
    break() {
        return new Return_1.Return(Return_1.ReturnType.Break, null);
    }
    continue() {
        return new Return_1.Return(Return_1.ReturnType.Continue, null);
    }
    successJSON(value) {
        return this.success(typeof value !== "string"
            ? JSON.stringify(value, (_, val) => (typeof val === "bigint" ? val.toString() : val), 4)
            : value);
    }
    successFormatted(value) {
        return this.success(typeof value !== "string" ? (0, util_1.inspect)(value, { depth: Infinity }) : value);
    }
    unsafeSuccess(value = null) {
        return new Return_1.Return(Return_1.ReturnType.Success, value);
    }
    success(value = null) {
        return new Return_1.Return(Return_1.ReturnType.Success, this.data.negated
            ? null
            : this.data.count !== null && typeof value === "string"
                ? (value !== "" ? value.split(this.data.count).length : 0)
                : value);
    }
}
exports.CompiledFunction = CompiledFunction;
//# sourceMappingURL=CompiledFunction.js.map