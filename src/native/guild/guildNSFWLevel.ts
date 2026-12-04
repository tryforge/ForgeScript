/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { GuildNSFWLevel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$guildNSFWLevel",
    version: "1.3.0",
    description: "Returns the nsfw level for this guild",
    brackets: false,
    aliases: [
        "$serverNSFWLevel"
    ],
    output: GuildNSFWLevel,
    args: [
        {
            name: "guild ID",
            description: "The guild to retrieve the data",
            rest: false,
            required: true,
            type: ArgType.Guild,
        },
    ],
    unwrap: true,
    execute(ctx, [guild]) {
        return this.success(GuildNSFWLevel[(guild ?? ctx.guild)?.nsfwLevel])
    },
})