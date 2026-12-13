/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { GuildFeature } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"
import array from "../../functions/array"

export default new NativeFunction({
    name: "$guildFeatures",
    version: "1.0.0",
    description: "Returns the features of a guild",
    aliases: ["$serverFeatures"],
    brackets: false,
    unwrap: true,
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
            description: "The separator to use for every feature",
            rest: false,
            type: ArgType.String,
            default: ", "
        },
    ],
    output: array(GuildFeature),
    execute(ctx, [guild, sep]) {
        return this.success((guild ?? ctx.guild)?.features.join(sep ?? ", "))
    },
})
