/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { BaseChannel, ThreadChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$threadTotalMessagesSent",
    version: "1.5.0",
    description: "Returns the total count of sent messages in a thread",
    aliases: ["$threadTotalMessagesCount"],
    brackets: false,
    unwrap: true,
    output: ArgType.Number,
    args: [
        {
            name: "channel ID",
            description: "The thread to pull data from",
            rest: false,
            required: true,
            type: ArgType.Channel,
            check: (i: BaseChannel) => i.isThread(),
        }
    ],
    async execute(ctx, [channel]) {
        const thread = (channel ?? ctx.channel) as ThreadChannel | null
        return this.success((thread?.isThread() ? thread.totalMessageSent : null) ?? 0)
    },
})