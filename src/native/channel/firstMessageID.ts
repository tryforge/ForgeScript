/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { BaseChannel, TextBasedChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$firstMessageID",
    version: "1.5.0",
    description: "Returns the first message sent in a channel",
    aliases: ["$channelFirstMessageID"],
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The channel to pull first message from",
            rest: false,
            required: true,
            type: ArgType.Channel,
            check: (i: BaseChannel) => "messages" in i
        },
    ],
    output: ArgType.Message,
    async execute(ctx, [channel]) {
        channel ??= ctx.channel
        const message = await (channel as TextBasedChannel | null)?.messages.fetch({ after: "0", limit: 1 }).catch(ctx.noop)
        return this.success(message ? message.firstKey() : null)
    },
})