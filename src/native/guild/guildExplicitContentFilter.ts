/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { GuildExplicitContentFilter } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$guildExplicitContentFilter",
    version: "1.3.0",
    description: "Returns the explicit content filter level of a guild",
    aliases: ["$serverExplicitContentFilter"],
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
    output: GuildExplicitContentFilter,
    execute(ctx, [guild]) {
        guild ??= ctx.guild
        return this.success(guild ? GuildExplicitContentFilter[guild.explicitContentFilter] : null)
    },
})
