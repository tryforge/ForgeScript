/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { BaseChannel, VoiceBasedChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$setVoiceBitrate",
    version: "1.4.0",
    description: "Sets the bitrate quality of a voice channel, returns bool",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The channel to edit bitrate",
            rest: false,
            required: true,
            type: ArgType.Channel,
            check: (i: BaseChannel) => i.isVoiceBased()
        },
        {
            name: "bitrate",
            description: "The new bitrate",
            rest: false,
            type: ArgType.Number,
            required: true,
        },
        {
            name: "reason",
            description: "The reason to change the bitrate",
            rest: false,
            required: false,
            type: ArgType.String
        }
    ],
    output: ArgType.Boolean,
    async execute(ctx, [channel, bitrate, reason]) {
        return this.success(
            !!(await (channel as VoiceBasedChannel).setBitrate(bitrate, reason || ctx.reason).catch(ctx.noop))
        )
    },
})