/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { BaseChannel, ThreadChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$modifyPostTags",
    version: "1.5.0",
    description: "Modifies tags of a forum post, returns bool",
    aliases: ["$editPostTags"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The post to edit tags on",
            rest: false,
            required: true,
            type: ArgType.Channel,
            check: (i: BaseChannel) => i.isThread(),
        },
        {
            name: "reason",
            description: "The reason for modifying post tags",
            rest: false,
            type: ArgType.String,
        },
        {
            name: "tags",
            description: "The tags for the post",
            rest: true,
            required: true,
            type: ArgType.String,
        }
    ],
    output: ArgType.Boolean,
    async execute(ctx, [channel, reason, tags]) {
        const post = channel as ThreadChannel
        return this.success(!!(await post.setAppliedTags([...new Set(post.appliedTags.filter((tag) => !tags.includes(tag)).concat(tags.filter((tag) => !post.appliedTags.includes(tag))))], reason || ctx.reason).catch(ctx.noop)))
    },
})