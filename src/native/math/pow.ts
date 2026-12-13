/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$pow",
    version: "1.0.0",
    description: "Exponentially multiply multiple numbers",
    aliases: ["$power"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "numbers",
            description: "The numbers to power by",
            rest: true,
            type: ArgType.Number,
            required: true,
        },
    ],
    output: ArgType.Number,
    execute(ctx, [numbers]) {
        return this.success(numbers.reduce((x, y) => x ** y))
    },
})