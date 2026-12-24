/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { MessageSearchEmbedType } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$setMessageSearchEmbedTypes",
    version: "2.9.0",
    description: "Sets the embed types filter for current guild message search",
    aliases: ["$setMessageSearchEmbedType"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "types",
            description: "The embed types to filter by",
            required: true,
            rest: true,
            type: ArgType.Enum,
            enum: MessageSearchEmbedType
        },
    ],
    execute(ctx, [types]) {
        ctx.messageSearch = {
            ...ctx.messageSearch,
            embedTypes: types
        }
        return this.success()
    },
})
