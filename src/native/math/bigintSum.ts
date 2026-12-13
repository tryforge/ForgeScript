/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$bigintSum",
    version: "1.3.0",
    description: "Returns the addition of multiple bigints",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "numbers",
            description: "The bigints to add",
            rest: true,
            type: ArgType.BigInt,
            required: true,
        },
    ],
    output: ArgType.BigInt,
    execute(ctx, [numbers]) {
        return this.success(numbers.reduce((x, y) => x + y))
    },
})
