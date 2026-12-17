/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import array from "../../functions/array"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$guildBannedMembers",
    version: "1.4.0",
    description: "Returns all banned member ids of a guild",
    aliases: ["$serverBannedMembers"],
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "guild ID",
            description: "The guild to pull banned members from",
            rest: false,
            required: true,
            type: ArgType.Guild,
        },
        {
            name: "separator",
            description: "The separator to use for every id",
            rest: false,
            type: ArgType.String,
            default: ", "
        }
    ],
    output: array<ArgType.User>(),
    async execute(ctx, [guild, sep]) {
        guild ??= ctx.guild

        const ids: string[] = []
        let after: string | undefined

        do {
            const bans = await guild?.bans.fetch({ limit: 1000, after }).catch(ctx.noop)
            if (!bans) break
            ids.push(...bans.keys())
            after = bans.size === 1000 ? bans.lastKey() : undefined
        } while (after)

        return this.success(ids.join(sep ?? ", "))
    },
})