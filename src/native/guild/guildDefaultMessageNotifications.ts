/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { GuildDefaultMessageNotifications } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$guildDefaultMessageNotifications",
    version: "1.3.0",
    description: "Returns the default message notifications of a guild",
    aliases: ["$serverDefaultMessageNotifications"],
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
    output: GuildDefaultMessageNotifications,
    execute(ctx, [guild]) {
        guild ??= ctx.guild
        return this.success(guild ? GuildDefaultMessageNotifications[guild.defaultMessageNotifications] : null)
    },
})
