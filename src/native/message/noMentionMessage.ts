/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

const NoMentionRegex = /<(?:@[&!]?|#)\d{16,23}>/g

export default new NativeFunction({
    name: "$noMentionMessage",
    version: "1.0.0",
    description: "Retrieves arguments from a message without mentions",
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
        const msg = ctx.args.join(" ").replace(NoMentionRegex, "").trim().split(/ +/)

        if (this.hasFields) return this.success(end ? msg.slice(index!, end) : msg[index!])
        return this.success(msg.join(" "))
    },
})
