/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { BaseChannel, ThreadChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$unarchiveThread",
    version: "1.0.0",
    description: "Unarchives a thread, returns bool",
    aliases: ["$unarchivePost"],
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The thread to unarchive",
            rest: false,
            required: true,
            type: ArgType.Channel,
            check: (i: BaseChannel) => i.isThread(),
        },
        {
            name: "reason",
            description: "The reason to unarchive this thread",
            rest: false,
            type: ArgType.String,
        },
    ],
    output: ArgType.Boolean,
    async execute(ctx, [channel, reason]) {
        const thread = (channel ?? ctx.channel) as ThreadChannel | null
        if (!thread?.isThread()) return this.success(false)

        return this.success(!!(await thread.setArchived(false, reason || ctx.reason).catch(ctx.noop)))
    },
})