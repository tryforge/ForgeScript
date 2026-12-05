/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import array from "../../functions/array"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$roleMembers",
    version: "1.0.0",
    description: "Returns the member ids from a role",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to pull the role from",
            rest: false,
            type: ArgType.Guild,
            required: true,
        },
        {
            name: "role ID",
            description: "The role to return its members",
            rest: false,
            type: ArgType.Role,
            pointer: 0,
            required: true,
        },
        {
            name: "separator",
            description: "The separator to use for each member",
            rest: false,
            type: ArgType.String,
            default: ", "
        },
    ],
    output: array<ArgType.Member>(),
    execute(ctx, [, role, sep]) {
        return this.success((role ?? ctx.role)?.members.map((x) => x.id).join(sep ?? ", "))
    },
})
