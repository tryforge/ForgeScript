/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$bigintDivide",
    version: "1.3.0",
    description: "Returns the division of multiple bigints, result is rounded towards zero",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "numbers",
            description: "The bigints to divide",
            rest: true,
            type: ArgType.BigInt,
            required: true,
        },
    ],
    output: ArgType.BigInt,
    execute(ctx, [numbers]) {
        return this.success(numbers.reduce((x, y) => x / y))
    },
})
