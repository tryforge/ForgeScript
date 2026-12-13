/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"
import parseTargetUsers from "../../functions/parseTargetUsers"
import array from "../../functions/array"

export default new NativeFunction({
    name: "$getInviteTargetUsers",
    version: "2.9.0",
    description: "Returns the target users of an invite",
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "invite",
            description: "The invite to get target users for",
            type: ArgType.Invite,
            required: true,
            rest: false
        },
        {
            name: "separator",
            description: "The separator to use for every id",
            rest: false,
            type: ArgType.String,
            default: ", "
        }
    ],
    output: array<ArgType.User>(),
    async execute(ctx, [invite, sep]) {
        const buffer = await invite.fetchTargetUsers().catch(ctx.noop)
        if (!buffer) return this.success()
        return this.success(parseTargetUsers(buffer).join(sep ?? ", "))
    },
})