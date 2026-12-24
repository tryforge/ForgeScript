/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { MessageSearchAuthorType } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$setMessageSearchAuthorTypes",
    version: "2.9.0",
    description: "Sets the author types filter for current guild message search",
    aliases: ["$setMessageSearchAuthorType"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "types",
            description: "The author types to filter by",
            required: true,
            rest: true,
            type: ArgType.Enum,
            enum: MessageSearchAuthorType
        },
    ],
    execute(ctx, [types]) {
        ctx.messageSearch = {
            ...ctx.messageSearch,
            authorTypes: types
        }
        return this.success()
    },
})
