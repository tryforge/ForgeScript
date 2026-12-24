/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$setMessageSearchRoleMentions",
    version: "2.9.0",
    description: "Sets the role mentions filter for current guild message search",
    aliases: ["$setMessageSearchRoleMention"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to pull roles from",
            required: true,
            rest: false,
            type: ArgType.Guild,
        },
        {
            name: "roles",
            description: "The roles to filter by",
            required: true,
            rest: true,
            type: ArgType.Role,
            pointer: 0
        },
    ],
    execute(ctx, [, roles]) {
        ctx.messageSearch = {
            ...ctx.messageSearch,
            mentionsRoleIds: roles
        }
        return this.success()
    },
})
