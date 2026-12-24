/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$setVoiceMute",
    version: "1.4.0",
    description: "Mutes a member from a voice channel, returns bool",
    aliases: ["$voiceMute", "$memberVoiceMute"],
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
            description: "The user to mute",
            rest: false,
            required: true,
            type: ArgType.Member,
            pointer: 0,
        },
        {
            name: "reason",
            description: "The reason to mute this user",
            rest: false,
            required: false,
            type: ArgType.String
        }
    ],
    output: ArgType.Boolean,
    async execute(ctx, [, member, reason]) {
        return this.success(!!(await member.voice.setMute(true, reason || ctx.reason).catch(ctx.noop)))
    },
})