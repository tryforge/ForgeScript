/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"
import { InviteTracker } from "../../structures/trackers/InviteTracker"

export default new NativeFunction({
    name: "$inviterID",
    version: "1.0.3",
    description: "Returns the user who invited this person",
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
            description: "The member to get its inviter",
            rest: false,
            required: true,
            type: ArgType.Member,
            pointer: 0
        },
    ],
    output: ArgType.User,
    execute(ctx, [guild, member]) {
        guild ??= ctx.guild
        member ??= ctx.member

        return this.success(
            this.hasFields ? InviteTracker.Inviters.get(guild!.id)?.get(member!.id)?.inviterId : null
        )
    },
})