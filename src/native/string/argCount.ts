/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$argCount",
    version: "1.0.0",
    description: "Counts the number of args in a message",
    aliases: ["$argsCount"],
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "text",
            description: "The text to count arguments from",
            required: true,
            rest: false,
            type: ArgType.String,
        },
    ],
    output: ArgType.Number,
    execute(ctx, [text]) {
        if (this.hasFields) {
            const trimmed = text?.trim()
            return this.success(trimmed ? trimmed.split(/ +/).length : 0)
        }
        return this.success(ctx.args.length)
    },
})