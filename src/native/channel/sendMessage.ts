/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { BaseChannel, Message } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$sendMessage",
    version: "1.0.0",
    description: "Sends a message to a channel",
    aliases: ["$channelSendMessage"],
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "channel ID",
            description: "The channel to send this message to",
            required: true,
            type: ArgType.Channel,
            rest: false,
            check: (i: BaseChannel) => i.isSendable(),
        },
        {
            name: "content",
            description: "The content for the message",
            type: ArgType.String,
            rest: false,
        },
        {
            name: "return message ID",
            description: "Whether to return the message id of the newly sent message",
            rest: false,
            type: ArgType.Boolean,
        },
    ],
    output: ArgType.Message,
    async execute(ctx, [channel, content, returnMessageID]) {
        ctx.container.content = content || undefined
        const msg = await ctx.container.send<Message<true>>(channel)
        return this.success(returnMessageID ? msg?.id : null)
    },
})
