/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { PermissionFlagsBits, PermissionsBitField } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"
import array from "../../functions/array"

export default new NativeFunction({
    name: "$memberPerms",
    version: "1.0.0",
    description: "Returns the perms of a member",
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
            description: "The member to return its perms",
            rest: false,
            type: ArgType.Member,
            pointer: 0,
            required: true,
        },
        {
            name: "separator",
            description: "The separator to use for every perm",
            type: ArgType.String,
            required: false,
            rest: false,
            default: ", "
        },
        {
            name: "return int",
            description: "Whether to return the perms as bitfield int",
            type: ArgType.Boolean,
            rest: false,
        },
    ],
    output: array(PermissionFlagsBits),
    execute(ctx, [, user, sep, int]) {
        const member = user ?? ctx.member ?? ctx.interaction?.member
        const perms = member
            ? new PermissionsBitField(
                typeof member.permissions === "string"
                    ? BigInt(member.permissions)
                    : member.permissions
            )
            : null

        return this.success(int ? perms?.bitfield : perms?.toArray().join(sep ?? ", "))
    },
})