/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$isVerified",
    version: "1.0.0",
    description: "Returns whether a member is verified on the guild",
    aliases: ["$memberIsVerified"],
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to pull the member from",
            rest: false,
            type: ArgType.Guild,
            required: true,
        },
        {
            name: "user ID",
            description: "The member to get its verified status",
            rest: false,
            type: ArgType.Member,
            pointer: 0,
            required: true,
        },
    ],
    output: ArgType.Boolean,
    execute(ctx, [, user]) {
        const member = user ?? ctx.member ?? ctx.interaction?.member
        return this.success(!!member?.pending)
    },
})