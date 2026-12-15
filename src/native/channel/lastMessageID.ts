/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { BaseChannel, TextBasedChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$lastMessageID",
    version: "1.2.0",
    description: "Returns the latest message sent in a channel",
    aliases: ["$channelLastMessageID"],
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The channel to pull last message from",
            rest: false,
            required: true,
            type: ArgType.Channel,
            check: (i: BaseChannel) => "messages" in i
        },
        {
            name: "user ID",
            description: "The user to get its last message sent",
            rest: false,
            required: false,
            type: ArgType.User
        }
    ],
    output: ArgType.Message,
    async execute(ctx, [channel, user]) {
        const chan = (channel ?? ctx.channel) as TextBasedChannel | null
        if (user) {
            const messages = await chan?.messages.fetch({ limit: 100 }).catch(ctx.noop)
            return this.success(messages ? messages.find((x) => x.author.id === user.id)?.id : null)
        }
        return this.success(chan?.lastMessageId)
    },
})