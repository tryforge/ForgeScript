/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$mentionedRoleCount",
    version: "1.3.0",
    description: "Returns the mentioned role count",
    aliases: ["$mentionedRolesCount"],
    unwrap: false,
    output: ArgType.Number,
    execute(ctx) {
        return this.success(ctx.message?.mentions.roles.size)
    },
})
