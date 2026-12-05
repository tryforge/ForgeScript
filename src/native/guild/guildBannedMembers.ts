/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import array from "../../functions/array"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$guildBannedMembers",
    version: "1.4.0",
    description: "Returns banned member ids of a guild",
    aliases: [
        "$serverBannedMembers"
    ],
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
    async execute(ctx, [g, sep]) {
        g ??= ctx.guild!
        const bans = await g?.bans.fetch().catch(ctx.noop)
        return this.success(bans ? bans.map((x) => x.user.id).join(sep ?? ", ") : null)
    },
})