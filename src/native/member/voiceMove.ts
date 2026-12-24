/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { BaseChannel, GuildVoiceChannelResolvable } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$voiceMove",
    version: "1.4.0",
    description: "Moves a member from a voice channel, returns bool",
    aliases: ["$memberVoiceMove"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to pull member from",
            rest: false,
            required: true,
            type: ArgType.Guild
        },
        {
            name: "user ID",
            description: "The user to move",
            rest: false,
            required: true,
            type: ArgType.Member,
            pointer: 0,
        },
        {
            name: "channel ID",
            description: "The voice channel to move this user to",
            rest: false,
            required: false,
            type: ArgType.Channel,
            check: (i: BaseChannel) => i.isVoiceBased(),
            pointer: 0
        },
        {
            name: "reason",
            description: "The reason for moving the user",
            rest: false,
            type: ArgType.String,
        }
    ],
    output: ArgType.Boolean,
    async execute(ctx, [, member, voice, reason]) {
        return this.success(
            !!(await member.voice.setChannel(voice as GuildVoiceChannelResolvable, reason || ctx.reason).catch(ctx.noop))
        )
    },
})