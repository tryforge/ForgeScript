/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { BaseChannel, TextChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$setChannelNSFW",
    version: "1.0.0",
    description: "Sets a channel nsfw state, returns bool",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The channel to set its nsfw state",
            rest: false,
            check: (i: BaseChannel) => "setNSFW" in i,
            type: ArgType.Channel,
            required: true,
        },
        {
            name: "state",
            description: "The state to set, omit to enable",
            rest: false,
            type: ArgType.Boolean,
            default: true
        },
    ],
    output: ArgType.Boolean,
    async execute(ctx, [channel, state]) {
        return this.success(!!(await (channel as TextChannel).setNSFW(state ?? true, ctx.reason).catch(ctx.noop)))
    },
})
