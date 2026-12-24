/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { BaseChannel, VideoQualityMode, VoiceBasedChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$setVoiceVideoQuality",
    version: "1.5.0",
    description: "Sets the video quality of a voice channel, returns bool",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The channel to edit video quality",
            rest: false,
            required: true,
            type: ArgType.Channel,
            check: (i: BaseChannel) => i.isVoiceBased()
        },
        {
            name: "quality",
            description: "The new video quality",
            rest: false,
            required: true,
            type: ArgType.Enum,
            enum: VideoQualityMode,
        },
        {
            name: "reason",
            description: "The reason to change the video quality",
            rest: false,
            required: false,
            type: ArgType.String
        }
    ],
    output: ArgType.Boolean,
    async execute(ctx, [channel, quality, reason]) {
        return this.success(
            !!(await (channel as VoiceBasedChannel).setVideoQualityMode(quality, reason || ctx.reason).catch(ctx.noop))
        )
    },
})