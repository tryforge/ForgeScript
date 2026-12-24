/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$setMessageSearchRepliedMessages",
    version: "2.9.0",
    description: "Sets the replied messages filter for current guild message search",
    aliases: ["$setMessageSearchRepliedMessage"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "messages",
            description: "The messages to filter by",
            required: true,
            rest: true,
            type: ArgType.String,
        },
    ],
    execute(ctx, [messages]) {
        ctx.messageSearch = {
            ...ctx.messageSearch,
            repliedToMessageIds: messages
        }
        return this.success()
    },
})
