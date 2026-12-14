/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { BaseChannel, ThreadChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$threadOwnerID",
    version: "2.2.0",
    description: "Returns the owner of a thread",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The thread to retrieve owner of",
            rest: false,
            required: true,
            type: ArgType.Channel,
            check: (i: BaseChannel) => i.isThread(),
        }
    ],
    output: ArgType.User,
    async execute(ctx, [channel]) {
        const thread = (channel ?? ctx.channel) as ThreadChannel | null
        return this.success(thread?.isThread() ? thread.ownerId : null)
    },
})