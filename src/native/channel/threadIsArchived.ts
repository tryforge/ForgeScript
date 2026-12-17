/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { BaseChannel, ThreadChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$threadIsArchived",
    version: "1.5.0",
    description: "Returns whether a thread is archived",
    aliases: [
        "$isArchived",
        "$threadArchived"
    ],
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The thread to check if it's archived",
            rest: false,
            required: true,
            type: ArgType.Channel,
            check: (i: BaseChannel) => i.isThread(),
        }
    ],
    output: ArgType.Boolean,
    async execute(ctx, [channel]) {
        const thread = (channel ?? ctx.channel) as ThreadChannel | null
        return this.success(thread?.isThread() ? !!thread.archived : false)
    },
})
