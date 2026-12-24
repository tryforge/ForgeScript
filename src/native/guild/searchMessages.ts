/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { MessageSearchSortMode } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"
import { SortType } from "../array/arraySort"
import array from "../../functions/array"

export default new NativeFunction({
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
            type: ArgType.Guild
        },
        {
            name: "limit",
            description: "The limit of messages to return",
            rest: false,
            type: ArgType.Number,
            default: 25
        },
        {
            name: "sort by",
            description: "The sorting algorithm to use",
            rest: false,
            type: ArgType.Enum,
            enum: MessageSearchSortMode
        },
        {
            name: "sort order",
            description: "The direction to sort, defaults to desc",
            rest: false,
            type: ArgType.Enum,
            enum: SortType,
            default: SortType.desc
        },
        {
            name: "separator",
            description: "The separator to use for each message",
            rest: false,
            type: ArgType.String,
            default: ", "
        },
    ],
    output: array<ArgType.Message>(),
    async execute(ctx, [guild, limit, sortBy, sortOrder, sep]) {
        const result = await guild.searchMessages({
            ...ctx.messageSearch,
            ...(limit !== null && { limit }),
            ...(sortBy !== null && { sortBy }),
            ...(sortOrder !== null && { sortOrder }),
        }).catch(ctx.noop)

        ctx.clearMessageSearchOptions()

        return this.success(result ? result.messages.map((x) => x.id).join(sep ?? ", ") : null)
    },
})