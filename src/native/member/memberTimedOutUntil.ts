/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { GuildMember } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$memberTimedOutUntil",
    version: "1.5.0",
    description: "Returns the timestamp until a member is timed out",
    aliases: ["$timedOutUntil"],
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "guild ID",
            description: "The guild to pull member from",
            rest: false,
            required: true,
            type: ArgType.Guild,
        },
        {
            name: "user ID",
            description: "The member to get timeout timestamp for",
            rest: false,
            type: ArgType.Member,
            pointer: 0,
            required: true,
        },
    ],
    output: ArgType.Number,
    execute(ctx, [, user]) {
        const member = user ?? ctx.member
        const intMember = ctx.interaction?.member

        return this.success(
            member instanceof GuildMember
                ? member.communicationDisabledUntil?.getTime() ?? 0
                : (
                    (!(intMember instanceof GuildMember) && intMember?.communication_disabled_until)
                        ? new Date(intMember.communication_disabled_until).getTime()
                        : 0
                )
        )
    },
})