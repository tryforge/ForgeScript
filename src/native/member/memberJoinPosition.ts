/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$memberJoinPosition",
    version: "1.5.0",
    description: "Returns the position at which the member joined the guild",
    unwrap: true,
    brackets: false,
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
            description: "The user to get its join position",
            rest: false,
            pointer: 0,
            type: ArgType.Member,
            required: true,
        },
    ],
    output: ArgType.Number,
    execute(ctx, [guild, member]) {
        guild ??= ctx.guild
        member ??= ctx.member

        return this.success(
            guild
                ? [...guild.members.cache.sorted((a, b) => a.joinedTimestamp! - b.joinedTimestamp!).values()]
                    .findIndex((x) => x.id === member?.id) + 1
                : 0
        )
    },
})