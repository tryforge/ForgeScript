/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$memberLowestRoleID",
    version: "1.5.0",
    description: "Returns the lowest role id of a member",
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "guild ID",
            description: "The guild to pull member from",
            rest: false,
            type: ArgType.Guild,
            required: true,
        },
        {
            name: "user ID",
            pointer: 0,
            description: "The member to get its lowest role id",
            rest: false,
            type: ArgType.Member,
            required: true,
        },
    ],
    output: ArgType.Role,
    execute(ctx, [guild, member]) {
        guild ??= ctx.guild
        member ??= ctx.member

        const lowest = member?.roles.cache
            .filter((x) => x.id !== guild?.id)
            .sort((a, b) => a.position - b.position)
            .first()

        return this.success(lowest?.id ?? guild?.id)
    },
})