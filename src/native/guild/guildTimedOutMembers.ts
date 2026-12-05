/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import array from "../../functions/array"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$guildTimedOutMembers",
    version: "1.5.0",
    description: "Returns all current timed out members of a guild",
    aliases: ["$serverTimedOutMembers"],
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "guild ID",
            description: "The guild to retrieve the data",
            rest: false,
            required: true,
            type: ArgType.Guild,
        },
        {
            name: "separator",
            description: "The separator to use for every member",
            rest: false,
            type: ArgType.String,
            default: ", "
        },
    ],
    output: array<ArgType.Member>(),
    async execute(ctx, [guild, sep]) {
        return this.success(
            (guild ?? ctx.guild)?.members.cache
                .filter((m) => m.isCommunicationDisabled())
                .map((x) => x.id)
                .join(sep ?? ", ")
        )
    },
})