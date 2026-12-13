/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$parseInt",
    version: "1.2.0",
    description: "Converts a string to an integer",
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "value",
            description: "The number to parse",
            rest: false,
            required: true,
            type: ArgType.String
        },
        {
            name: "radix",
            description: "The radix to use for the parser",
            rest: false,
            required: false,
            type: ArgType.Number
        }
    ],
    output: ArgType.Number,
    execute(ctx, [val, radix]) {
        return this.success(parseInt(val, radix ?? undefined))
    },
})