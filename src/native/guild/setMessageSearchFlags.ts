/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$setMessageSearchFlags",
    version: "2.9.0",
    description: "Sets the flags for current guild message search",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "nsfw",
            description: "Whether to include results from age-restricted channels",
            rest: false,
            type: ArgType.Boolean,
            default: false
        },
        {
            name: "pinned",
            description: "Whether to filter by pinned messages",
            rest: false,
            type: ArgType.Boolean,
        },
        {
            name: "mention everyone",
            description: "Whether to filter by messages including @everyone mentions",
            rest: false,
            type: ArgType.Boolean,
        },
    ],
    execute(ctx, [includeNsfw, pinned, mentionEveryone]) {
        ctx.messageSearch = {
            ...ctx.messageSearch,
            ...(includeNsfw !== null && { includeNsfw }),
            ...(pinned !== null && { pinned }),
            ...(mentionEveryone !== null && { mentionEveryone }),
        }
        return this.success()
    },
})
