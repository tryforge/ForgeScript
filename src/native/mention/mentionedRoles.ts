/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import array from "../../functions/array"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$mentionedRoles",
    version: "1.0.0",
    description: "Returns the mentioned roles",
    aliases: ["$mentionedRole"],
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "index",
            description: "The index of the role",
            rest: false,
            type: ArgType.Number,
            required: true,
        },
    ],
    output: array<ArgType.Role>(),
    execute(ctx, [index]) {
        return this.success(
            this.hasFields
                ? ctx.message?.mentions.roles.at(index!)?.id
                : ctx.message?.mentions.roles.map((x) => x.id).join(", ")
        )
    },
})
