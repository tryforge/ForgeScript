/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$memberSetNickname",
    version: "1.0.7",
    description: "Edits the nickname of a member, returns bool",
    brackets: true,
    unwrap: true,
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
            description: "The member to edit its nickname",
            rest: false,
            required: true,
            pointer: 0,
            type: ArgType.Member,
        },
        {
            name: "nickname",
            description: "The new nickname, leave empty to reset",
            rest: false,
            type: ArgType.String,
        },
    ],
    output: ArgType.Boolean,
    async execute(ctx, [guild, member, nick]) {
        const edit = member.id === ctx.client.user.id
            ? guild.members.editMe({ nick, reason: ctx.reason })
            : member.setNickname(nick, ctx.reason)

        return this.success(!!(await edit.catch(ctx.noop)))
    },
})