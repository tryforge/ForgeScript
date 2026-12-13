/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import array from "../../functions/array"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$guildChannelIDs",
    version: "1.3.0",
    description: "Returns every channel id of the guild",
    aliases: ["$serverChannelIDs"],
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "guild ID",
            description: "The guild to get channel ids from",
            rest: false,
            required: true,
            type: ArgType.Guild,
        },
        {
            name: "separator",
            description: "The separator to use for every channel",
            rest: false,
            type: ArgType.String,
            default: ", "
        }
    ],
    output: array<ArgType.Channel>(),
    execute(ctx, [guild, sep]) {
        guild ??= ctx.guild!
        return this.success(guild?.channels.cache.map((x) => x.id).join(sep ?? ", "))
    },
})