/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import array from "../../functions/array"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$roleTags",
    version: "1.3.0",
    description: "Returns all tags of a role",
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
            description: "The role to return its tags",
            rest: false,
            type: ArgType.Role,
            pointer: 0,
            required: true,
        },
        {
            name: "separator",
            description: "The separator to use for every tag",
            type: ArgType.String,
            required: false,
            rest: false,
            default: ", "
        },
    ],
    output: array<ArgType.String>(),
    execute(ctx, [, role, sep]) {
        role ??= ctx.role
        return this.success(Object.entries(role?.tags ?? {}).filter((x) => x[1] === true).map((x) => x[0]).join(sep ?? ", "))
    },
})