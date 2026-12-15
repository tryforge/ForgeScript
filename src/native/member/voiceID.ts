/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$voiceID",
    version: "1.0.3",
    description: "Returns the voice channel id a member is connected to",
    aliases: ["$memberVoiceID"],
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "guild ID",
            description: "The guild to pull member from",
            required: true,
            rest: false,
            type: ArgType.Guild,
        },
        {
            name: "user ID",
            description: "The member to get its voice channel",
            rest: false,
            type: ArgType.Member,
            pointer: 0,
            required: true,
        },
    ],
    output: ArgType.Channel,
    execute(ctx, [, member]) {
        return this.success((member ?? ctx.member)?.voice.channelId)
    },
})
