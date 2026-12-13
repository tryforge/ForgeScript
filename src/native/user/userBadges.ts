/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { UserFlags } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"
import array from "../../functions/array"

export default new NativeFunction({
    name: "$userBadges",
    version: "1.0.0",
    description: "Returns the public badges of a user",
    aliases: ["$userFlags"],
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "user ID",
            description: "The user to return its badges",
            required: true,
            rest: false,
            type: ArgType.User,
        },
        {
            name: "separator",
            description: "The separator to use for every badge",
            rest: false,
            type: ArgType.String,
            default: ", "
        },
    ],
    output: array(UserFlags),
    async execute(ctx, [user, sep]) {
        return this.success((user ?? ctx.user)?.flags?.toArray().join(sep ?? ", "))
    },
})