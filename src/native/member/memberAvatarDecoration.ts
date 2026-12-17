/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { CDN, GuildMember } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$memberAvatarDecoration",
    version: "2.4.0",
    description: "Returns the avatar decoration of a member",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to pull member from",
            rest: false,
            type: ArgType.Guild,
            required: true,
        },
        {
            name: "user ID",
            description: "The member to get its avatar decoration",
            pointer: 0,
            rest: false,
            type: ArgType.Member,
            required: true,
        },
    ],
    output: ArgType.URL,
    execute(ctx, [, user]) {
        const member = user ?? ctx.member ?? ctx.interaction?.member
        if (member instanceof GuildMember)
            return this.success(member.displayAvatarDecorationURL())

        const decor = member?.avatar_decoration_data ?? member?.user?.avatar_decoration_data
        return this.success(decor ? new CDN().avatarDecoration(decor.asset) : null)
    },
})