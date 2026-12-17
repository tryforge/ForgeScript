"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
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
            type: structures_1.ArgType.Guild,
        },
    ],
    output: discord_js_1.GuildDefaultMessageNotifications,
    execute(ctx, [guild]) {
        guild ??= ctx.guild;
        return this.success(guild ? discord_js_1.GuildDefaultMessageNotifications[guild.defaultMessageNotifications] : null);
    },
});
//# sourceMappingURL=guildDefaultMessageNotifications.js.map