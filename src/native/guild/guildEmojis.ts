/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import array from "../../functions/array"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$guildEmojis",
    version: "1.3.0",
    description: "Returns every emoji of the guild",
    aliases: ["$serverEmojis"],
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "guild ID",
            description: "The guild to get emojis from",
            rest: false,
            required: true,
            type: ArgType.Guild,
        },
        {
            name: "separator",
            description: "The separator to use for every emoji",
            rest: false,
            type: ArgType.String,
            default: ", "
        }
    ],
    output: array<ArgType.String>(),
    execute(ctx, [guild, sep]) {
        guild ??= ctx.guild!
        return this.success(guild?.emojis.cache.map((x) => x.toString()).join(sep ?? ", "))
    },
})