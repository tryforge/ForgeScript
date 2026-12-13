/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"
import parseTargetUsers from "../../functions/parseTargetUsers"

export default new NativeFunction({
    name: "$addInviteTargetUsers",
    version: "2.9.0",
    description: "Adds target users to an existing invite, returns bool",
    aliases: ["$addInviteTargetUser"],
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "invite",
            description: "The code of the invite",
            type: ArgType.Invite,
            required: true,
            rest: false
        },
        {
            name: "users",
            description: "The users to add to the invite",
            rest: true,
            required: true,
            type: ArgType.User
        }
    ],
    output: ArgType.Boolean,
    async execute(ctx, [invite, users]) {
        const buffer = await invite.fetchTargetUsers().catch(ctx.noop)
        if (!buffer) return this.success(false)

        return this.success(!!(
            await invite.updateTargetUsers([
                ...parseTargetUsers(buffer),
                ...users
            ]).then(() => true).catch(ctx.noop)
        ))
    },
})