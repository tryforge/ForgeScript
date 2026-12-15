/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { BaseChannel, ThreadChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$addThreadMember",
    version: "1.0.0",
    description: "Adds a member to a thread, returns bool",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to pull member from",
            rest: false,
            required: true,
            type: ArgType.Guild,
        },
        {
            name: "channel ID",
            description: "The thread to add member to",
            pointer: 0,
            rest: false,
            required: true,
            type: ArgType.Channel,
            check: (i: BaseChannel) => i.isThread(),
        },
        {
            name: "user ID",
            description: "The member to add",
            pointer: 0,
            rest: false,
            required: true,
            type: ArgType.Member,
        },
    ],
    output: ArgType.Boolean,
    async execute(ctx, [, channel, member]) {
        return this.success(!!(await (channel as ThreadChannel).members.add(member).catch(ctx.noop)))
    },
})
