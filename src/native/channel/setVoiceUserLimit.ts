/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { BaseChannel, VoiceBasedChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$setVoiceUserLimit",
    version: "1.4.0",
    description: "Sets the limit of users that can connect to this voice channel, returns bool",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The channel to edit user limit",
            rest: false,
            required: true,
            type: ArgType.Channel,
            check: (i: BaseChannel) => i.isVoiceBased()
        },
        {
            name: "limit",
            description: "The new user limit",
            rest: false,
            type: ArgType.Number,
            required: true,
        },
        {
            name: "reason",
            description: "The reason to change the user limit",
            rest: false,
            required: false,
            type: ArgType.String
        }
    ],
    output: ArgType.Boolean,
    async execute(ctx, [channel, limit, reason]) {
        return this.success(
            !!(await (channel as VoiceBasedChannel).setUserLimit(limit, reason || ctx.reason).catch(ctx.noop))
        )
    },
})