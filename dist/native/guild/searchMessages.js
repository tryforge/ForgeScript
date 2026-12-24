"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const structures_1 = require("../../structures");
const arraySort_1 = require("../array/arraySort");
const array_1 = __importDefault(require("../../functions/array"));
exports.default = new structures_1.NativeFunction({
    name: "$searchMessages",
    version: "2.9.0",
    description: "Searches for messages on a guild using filters",
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to search messages on",
            rest: false,
            required: true,
            type: structures_1.ArgType.Guild
        },
        {
            name: "limit",
            description: "The limit of messages to return",
            rest: false,
            type: structures_1.ArgType.Number,
            default: 25
        },
        {
            name: "sort by",
            description: "The sorting algorithm to use",
            rest: false,
            type: structures_1.ArgType.Enum,
            enum: discord_js_1.MessageSearchSortMode
        },
        {
            name: "sort order",
            description: "The direction to sort, defaults to desc",
            rest: false,
            type: structures_1.ArgType.Enum,
            enum: arraySort_1.SortType,
            default: arraySort_1.SortType.desc
        },
        {
            name: "separator",
            description: "The separator to use for each message",
            rest: false,
            type: structures_1.ArgType.String,
            default: ", "
        },
    ],
    output: (0, array_1.default)(),
    async execute(ctx, [guild, limit, sortBy, sortOrder, sep]) {
        const result = await guild.searchMessages({
            ...ctx.messageSearch,
            ...(limit !== null && { limit }),
            ...(sortBy !== null && { sortBy }),
            ...(sortOrder !== null && { sortOrder }),
        }).catch(ctx.noop);
        ctx.clearMessageSearchOptions();
        return this.success(result ? result.messages.map((x) => x.id).join(sep ?? ", ") : null);
    },
});
//# sourceMappingURL=searchMessages.js.map