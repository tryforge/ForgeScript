/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$voiceSessionID",
    version: "2.9.0",
    description: "Returns the voice session id of a member",
    aliases: ["$memberVoiceSessionID"],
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
            description: "The member to get its voice session",
            rest: false,
            type: ArgType.Member,
            pointer: 0,
            required: true,
        },
    ],
    output: ArgType.String,
    execute(ctx, [, member]) {
        return this.success((member ?? ctx.member)?.voice.sessionId)
    },
})
