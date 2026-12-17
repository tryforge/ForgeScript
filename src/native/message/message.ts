/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures/@internal/NativeFunction"

export default new NativeFunction({
    name: "$message",
    version: "1.0.0",
    description: "Retrieves arguments from a message command",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "index",
            description: "The index of the arg to get",
            type: ArgType.Number,
            required: true,
            rest: false,
        },
        {
            name: "end index",
            description: "The end index",
            rest: false,
            type: ArgType.Number,
        },
    ],
    output: ArgType.String,
    execute(ctx, [index, end]) {
        if (this.hasFields) {
            return this.success(end ? ctx.args.slice(index!, end).join(" ") : ctx.args[index!])
        }
        return this.success(ctx.args.join(" "))
    },
})
