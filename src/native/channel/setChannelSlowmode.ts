/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { BaseChannel, TextChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$setChannelSlowmode",
    version: "1.0.0",
    description: "Sets a channel slowmode, returns bool",
    brackets: true,
    unwrap: true,
    output: ArgType.Boolean,
    args: [
        {
            name: "channel ID",
            description: "The channel to set slowmode for",
            rest: false,
            check: (i: BaseChannel) => "setRateLimitPerUser" in i,
            type: ArgType.Channel,
            required: true,
        },
        {
            name: "seconds",
            description: "The number of seconds per message, omit to clear",
            rest: false,
            type: ArgType.Number,
            default: 0
        },
    ],
    async execute(ctx, [channel, seconds]) {
        return this.success(
            !!(await (channel as TextChannel).setRateLimitPerUser(seconds || 0, ctx.reason).catch(ctx.noop))
        )
    },
})
