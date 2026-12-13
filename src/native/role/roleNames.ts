/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import array from "../../functions/array"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$roleNames",
    version: "1.0.0",
    description: "Returns the role names of a guild",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to return the roles of",
            rest: false,
            type: ArgType.Guild,
            required: true,
        },
        {
            name: "separator",
            description: "The separator to use for each role",
            rest: false,
            required: true,
            type: ArgType.String,
            default: ", "
        },
    ],
    output: array<ArgType.String>(),
    execute(ctx, [guild, sep]) {
        return this.success(
            (guild ?? ctx.guild)?.roles.cache
                .filter((r) => r.guild.id !== r.id)
                .map((x) => x.name)
                .join(sep ?? ", ")
        )
    },
})
