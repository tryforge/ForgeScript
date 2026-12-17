/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { BaseChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$messageStickerCount",
    version: "1.4.0",
    description: "Returns the sticker count of a message",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            rest: false,
            required: true,
            description: "The channel to pull message from",
            type: ArgType.Channel,
            check: (i: BaseChannel) => i.isTextBased(),
        },
        {
            name: "message ID",
            pointer: 0,
            description: "The message to get its sticker count",
            rest: false,
            required: true,
            type: ArgType.Message,
        }
    ],
    output: ArgType.Number,
    execute(ctx, [, message]) {
        return this.success((message ?? ctx.message)?.stickers.size)
    },
})
