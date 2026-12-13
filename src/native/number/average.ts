/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$average",
    version: "1.5.0",
    description: "Calculates the average of given numbers",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "separator",
            description: "The delimiter of each value",
            rest: false,
            required: true,
            type: ArgType.String
        },
        {
            name: "values",
            description: "The values separated by `separator`",
            rest: false,
            required: true,
            type: ArgType.String
        }
    ],
    output: ArgType.Number,
    execute(ctx, [sep, values]) {
        const n = values.split(sep).map(Number)
        return this.success(
            n.reduce((x, y) => x + y, 0) / n.length
        )
    },
})