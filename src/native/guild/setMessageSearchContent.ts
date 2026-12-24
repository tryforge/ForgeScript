/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$setMessageSearchContent",
    version: "2.9.0",
    description: "Sets the content filter for current guild message search",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "content",
            description: "The content to filter by",
            required: true,
            rest: false,
            type: ArgType.String,
        },
        {
            name: "slop",
            description: "The max number of words to skip between matching tokens",
            rest: false,
            type: ArgType.Number,
            default: 2
        },
    ],
    execute(ctx, [content, slop]) {
        ctx.messageSearch = {
            ...ctx.messageSearch,
            content,
            slop: slop || undefined
        }
        return this.success()
    },
})
