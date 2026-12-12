/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$isFloat",
    version: "1.0.0",
    description: "Returns whether the number is a float",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "number",
            description: "The number to check",
            required: true,
            rest: false,
            type: ArgType.String,
        },
    ],
    output: ArgType.Boolean,
    execute(ctx, [n]) {
        return this.success(!!n && !isNaN(Number(n)) ? Number(n) % 1 !== 0 : false)
    },
})