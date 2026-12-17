/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$rolePosition",
    version: "1.0.0",
    description: "Returns the position of a role",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to pull role from",
            rest: false,
            type: ArgType.Guild,
            required: true,
        },
        {
            name: "role ID",
            description: "The role to return its position",
            rest: false,
            type: ArgType.Role,
            pointer: 0,
            required: true,
        },
        {
            name: "asc order",
            description: "Whether to count roles in ascending order (top to bottom)",
            rest: false,
            type: ArgType.Boolean,
        },
    ],
    output: ArgType.Number,
    execute(ctx, [guild, role, asc]) {
        guild ??= ctx.guild
        role ??= ctx.role

        return this.success(
            guild && role
                ? (asc ? guild.roles.cache.size - role.position : role.position)
                : null
        )
    },
})