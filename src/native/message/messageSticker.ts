/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { BaseChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$messageSticker",
    version: "1.4.0",
    description: "Retrieves a sticker url from a message",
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
            description: "The message to get its stickers",
            rest: false,
            required: true,
            type: ArgType.Message,
        },
        {
            name: "index",
            description: "The index to get sticker of",
            rest: false,
            required: true,
            type: ArgType.Number,
        }
    ],
    output: ArgType.Sticker,
    execute(ctx, [, message, index]) {
        return this.success((message ?? ctx.message)?.stickers.at(index ?? 0)?.url)
    },
})
