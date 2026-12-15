/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$guildLowestRoleID",
    version: "1.5.0",
    description: "Returns the lowest role id of a guild",
    aliases: ["$serverLowestRoleID"],
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to retrieve its lowest role",
            rest: false,
            required: true,
            type: ArgType.Guild,
        },
    ],
    output: ArgType.Role,
    execute(ctx, [guild]) {
        guild ??= ctx.guild

        const lowest = guild?.roles.cache
            .filter((x) => x.id !== guild.id)
            .sort((a, b) => a.position - b.position)
            .first()

        return this.success(lowest?.id ?? guild?.id)
    },
})