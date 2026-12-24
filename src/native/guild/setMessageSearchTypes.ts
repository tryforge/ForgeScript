/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { MessageSearchHasType } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$setMessageSearchTypes",
    version: "2.9.0",
    description: "Sets the types filter for current guild message search",
    aliases: ["$setMessageSearchType"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "types",
            description: "The content types to filter by",
            required: true,
            rest: true,
            type: ArgType.Enum,
            enum: MessageSearchHasType
        },
    ],
    execute(ctx, [types]) {
        ctx.messageSearch = {
            ...ctx.messageSearch,
            has: types
        }
        return this.success()
    },
})
