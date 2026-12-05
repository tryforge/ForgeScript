/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import array from "../../functions/array"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$guildIDs",
    version: "1.0.0",
    description: "Returns all guilds the bot is in",
    aliases: ["$serverIDs"],
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "separator",
            description: "The separator to use for each guild",
            type: ArgType.String,
            required: true,
            rest: false,
            default: ", "
        },
    ],
    output: array<ArgType.Guild>(),
    execute(ctx, [sep]) {
        return this.success(ctx.client.guilds.cache.map((x) => x.id).join(sep ?? ", "))
    },
})
