/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ChannelType } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$guildChannelCount",
    version: "1.0.0",
    description: "Returns the channel count of a guild",
    aliases: ["$serverChannelCount"],
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to get channels from",
            rest: false,
            type: ArgType.Guild,
            required: true,
        },
        {
            name: "categories",
            description: "The categories to filter by",
            rest: true,
            enum: ChannelType,
            type: ArgType.Enum,
        },
    ],
    output: ArgType.Number,
    execute(ctx, [guild, categories]) {
        guild ??= ctx.guild
        return this.success(
            (categories.length === 0
                ? guild?.channels.cache
                : guild?.channels.cache.filter((x) => categories.includes(x.type))
            )?.size
        )
    },
})
