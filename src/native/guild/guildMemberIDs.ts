/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import array from "../../functions/array"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$guildMemberIDs",
    version: "1.4.0",
    description: "Returns all cached member ids of a guild",
    aliases: [
        "$memberIDs",
        "$serverMemberIDs"
    ],
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to pull members from",
            rest: false,
            required: true,
            type: ArgType.Guild,
        },
        {
            name: "separator",
            description: "The separator to use for each member",
            rest: false,
            type: ArgType.String,
            default: ", "
        }
    ],
    output: array<ArgType.Member>(),
    execute(ctx, [guild, sep]) {
        guild ??= ctx.guild
        return this.success(guild?.members.cache.map((x) => x.id).join(sep ?? ", "))
    },
})