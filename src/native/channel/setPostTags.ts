/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { BaseChannel, ThreadChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$setPostTags",
    version: "2.5.0",
    description: "Sets tags to a forum post, returns bool",
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "channel ID",
            description: "The post to set tags on",
            rest: false,
            required: true,
            type: ArgType.Channel,
            check: (i: BaseChannel) => i.isThread(),
        },
        {
            name: "reason",
            description: "The reason for setting post tags",
            rest: false,
            type: ArgType.String,
        },
        {
            name: "tags",
            description: "The tags for the post",
            rest: true,
            type: ArgType.String,
        }
    ],
    output: ArgType.Boolean,
    async execute(ctx, [channel, reason, tags]) {
        return this.success(
            !!(await (channel as ThreadChannel).setAppliedTags(tags, reason || ctx.reason).catch(ctx.noop))
        )
    },
})