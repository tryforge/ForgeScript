/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { BaseChannel, ThreadChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$threadIsLocked",
    version: "2.7.0",
    description: "Returns whether a thread is locked",
    aliases: [
        "$isLocked",
        "$threadLocked"
    ],
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The thread to check if it's locked",
            rest: false,
            required: true,
            type: ArgType.Channel,
            check: (i: BaseChannel) => i.isThread(),
        }
    ],
    output: ArgType.Boolean,
    async execute(ctx, [channel]) {
        const thread = (channel ?? ctx.channel) as ThreadChannel | null
        return this.success(thread?.isThread() ? !!thread.locked : false)
    },
})
