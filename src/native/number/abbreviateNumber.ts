/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

const Formatter = Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 2,
})

export default new NativeFunction({
    name: "$abbreviateNumber",
    version: "1.0.0",
    description: "Abbreviates given number",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "number",
            description: "The number to abbreviate",
            rest: false,
            required: true,
            type: ArgType.Number,
        },
    ],
    output: ArgType.String,
    execute(ctx, [n]) {
        return this.success(Formatter.format(n))
    },
})
