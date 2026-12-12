/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$logn",
    version: "1.0.0",
    description: "Returns the natural logarithm (base e) of a number",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "number",
            description: "The number to get its logarithm",
            rest: false,
            type: ArgType.Number,
            required: true,
        },
    ],
    output: ArgType.Number,
    execute(ctx, [n]) {
        return this.success(Math.log(n))
    },
})
