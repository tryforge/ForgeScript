/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ChannelType } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$randomGuildChannelID",
    version: "1.0.3",
    description: "Returns a random channel ID of a guild",
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "guild ID",
            description: "The guild to get channel from",
            rest: false,
            required: true,
            type: ArgType.Guild,
        },
        {
            name: "types",
            description: "The channel types to get an id from",
            type: ArgType.Enum,
            rest: true,
            required: false,
            enum: ChannelType
        }
    ],
    output: ArgType.Channel,
    execute(ctx, [guild, types]) {
        guild ??= ctx.guild
        types ??= []

        return this.success(
            types.length === 0
                ? guild?.channels.cache.randomKey()
                : guild?.channels.cache.filter((x) => types.includes(x.type)).randomKey()
        )
    },
})
