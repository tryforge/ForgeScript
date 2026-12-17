/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import array from "../../functions/array"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$mentioned",
    version: "1.0.0",
    description: "Returns the mentioned users",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "index",
            description: "The index of the user",
            rest: false,
            type: ArgType.Number,
            required: true,
        },
        {
            name: "return author",
            description: "Whether to return the author ID if not found",
            rest: false,
            type: ArgType.Boolean,
        },
    ],
    output: array<ArgType.User>(),
    execute(ctx, [index, rt]) {
        const id: string | undefined = this.hasFields
            ? ctx.message?.mentions.users.at(index!)?.id
            : ctx.message?.mentions.users.map((x) => x.id).join(", ")

        return this.success(id ?? (rt ? ctx.user?.id : null))
    },
})
