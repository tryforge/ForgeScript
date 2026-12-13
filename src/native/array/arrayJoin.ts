/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import array from "../../functions/array"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$arrayJoin",
    version: "1.0.0",
    description: "Joins all elements from an array with given separator",
    unwrap: true,
    output: array<ArgType.Unknown>(),
    args: [
        {
            name: "variable",
            description: "The variable the array is held on",
            rest: false,
            required: true,
            type: ArgType.String,
        },
        {
            name: "separator",
            description: "The separator to use for every element",
            rest: false,
            type: ArgType.String,
            default: ", "
        },
    ],
    brackets: true,
    execute(ctx, [name, sep]) {
        const arr = ctx.getEnvironmentKey(name)
        return this.success(Array.isArray(arr) ? arr.join(sep ?? ", ") : undefined)
    },
})
