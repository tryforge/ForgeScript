/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { BaseChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"
import { VoiceRegionType } from "./setVoiceRegion"

export default new NativeFunction({
    name: "$channelVoiceRegion",
    version: "1.5.0",
    description: "Returns the region of a voice channel",
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "channel ID",
            description: "The channel to get its region",
            rest: false,
            required: true,
            type: ArgType.Channel,
            check: (i: BaseChannel) => i.isVoiceBased()
        },
    ],
    output: VoiceRegionType,
    execute(ctx, [chan]) {
        chan ??= ctx.channel
        return this.success(chan?.isVoiceBased() ? chan.rtcRegion : undefined)
    },
})