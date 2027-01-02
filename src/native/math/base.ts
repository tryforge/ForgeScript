/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$base",
    version: "1.1.0",
    description: "Converts a number from one base to another",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "number",
            description: "The target number for conversion",
            rest: false,
            required: true,
            type: ArgType.String,
        },
        {
            name: "to",
            description: "The target base",
            rest: false,
            required: true,
            type: ArgType.Number,
        },
        {
            name: "from",
            description: "The source base",
            rest: false,
            type: ArgType.Number,
        },
    ],
    output: [
        ArgType.Number,
        ArgType.String
    ],
    execute(ctx, [n, to, from]) {
        return this.success(parseInt(n, from ?? 10).toString(to))
    },
})
