/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { GuildMFALevel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$guildMFALevel",
    version: "1.3.0",
    description: "Returns the MFA level of a guild",
    aliases: ["$serverMFALevel"],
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
    output: GuildMFALevel,
    execute(ctx, [guild]) {
        guild ??= ctx.guild
        return this.success(guild ? GuildMFALevel[guild.mfaLevel] : null)
    },
})
