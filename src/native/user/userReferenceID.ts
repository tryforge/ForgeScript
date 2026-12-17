/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { BaseChannel, TextBasedChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$userReferenceID",
    version: "1.5.0",
    description: "Returns the id of the user this message replies to",
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "channel ID",
            rest: false,
            required: true,
            description: "The channel to get the message from",
            type: ArgType.Channel,
            check: (i: BaseChannel) => i.isTextBased()
        },
        {
            name: "message ID",
            description: "The message to get its reference user",
            rest: false,
            type: ArgType.Message,
            pointer: 0,
            required: true,
        },
    ],
    output: ArgType.User,
    async execute(ctx, [channel, message]) {
        const chan = (channel ?? ctx.channel) as TextBasedChannel | null
        const msg = (message ?? ctx.message)?.reference?.messageId
        return this.success(msg ? (await chan?.messages.fetch(msg).catch(() => null))?.author.id : undefined)
    }
})