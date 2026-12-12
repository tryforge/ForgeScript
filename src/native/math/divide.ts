/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$divide",
    version: "1.0.0",
    description: "Returns the division of multiple numbers",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "numbers",
            description: "The numbers to divide",
            rest: true,
            type: ArgType.Number,
            required: true,
        },
    ],
    output: ArgType.Number,
    execute(ctx, [numbers]) {
        return this.success(numbers.reduce((x, y) => x / y))
    },
})
