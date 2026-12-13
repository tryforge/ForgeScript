/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$min",
    version: "1.0.7",
    description: "Returns the smallest number of the ones given",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "numbers",
            description: "The numbers among which to find the smallest",
            rest: true,
            type: ArgType.Number,
            required: true,
        },
    ],
    output: ArgType.Number,
    execute(ctx, [numbers]) {
        return this.success(Math.min(...numbers))
    },
})
