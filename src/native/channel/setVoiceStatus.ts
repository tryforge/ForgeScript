/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { type BaseChannel, ChannelType, VoiceChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$setVoiceStatus",
    version: "2.9.0",
    description: "Sets the custom status of a voice channel, returns bool",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The channel to edit status",
            rest: false,
            required: true,
            type: ArgType.Channel,
            check: (i: BaseChannel) => i.type === ChannelType.GuildVoice
        },
        {
            name: "status",
            description: "The new custom status, leave empty to clear",
            rest: false,
            type: ArgType.String,
        },
        {
            name: "reason",
            description: "The reason to change the status",
            rest: false,
            type: ArgType.String
        }
    ],
    output: ArgType.Boolean,
    async execute(ctx, [channel, status, reason]) {
        return this.success(
            !!(await (channel as VoiceChannel).setStatus(status, reason || ctx.reason).then(() => true).catch(ctx.noop))
        )
    },
})