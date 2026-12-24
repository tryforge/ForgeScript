/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { type BaseChannel, ChannelType, VoiceChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$channelVoiceStatus",
    version: "2.9.0",
    description: "Returns the custom status of a voice channel",
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "channel ID",
            description: "The channel to get its status",
            rest: false,
            required: true,
            type: ArgType.Channel,
            check: (i: BaseChannel) => i.type === ChannelType.GuildVoice
        },
    ],
    output: ArgType.String,
    execute(ctx, [chan]) {
        chan ??= ctx.channel
        return this.success(chan instanceof VoiceChannel ? chan.status : null)
    },
})