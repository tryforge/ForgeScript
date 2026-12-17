/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { GuildNSFWLevel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$guildNSFWLevel",
    version: "1.3.0",
    description: "Returns the NSFW level of a guild",
    aliases: ["$serverNSFWLevel"],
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
    ],
    output: GuildNSFWLevel,
    execute(ctx, [guild]) {
        guild ??= ctx.guild
        return this.success(guild ? GuildNSFWLevel[guild.nsfwLevel] : null)
    },
})