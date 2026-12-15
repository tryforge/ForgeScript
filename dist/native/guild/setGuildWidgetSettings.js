"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$setGuildWidgetSettings",
    version: "2.1.0",
    description: "Sets the widget settings of a guild, returns bool",
    aliases: ["$setServerWidgetSettings"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to set widget settings on",
            rest: false,
            required: true,
            type: structures_1.ArgType.Guild,
        },
        {
            name: "channel ID",
            description: "The invite channel for the widget",
            rest: false,
            type: structures_1.ArgType.Channel,
            pointer: 0,
            check: (i) => (i instanceof discord_js_1.GuildChannel && !(i instanceof discord_js_1.StageChannel) && !(i instanceof discord_js_1.CategoryChannel))
        },
        {
            name: "enabled",
            description: "Whether to enable the widget",
            rest: false,
            type: structures_1.ArgType.Boolean,
        },
        {
            name: "reason",
            description: "The reason for this action",
            rest: false,
            type: structures_1.ArgType.String,
        },
    ],
    output: structures_1.ArgType.Boolean,
    async execute(ctx, [guild, chan, enabled, reason]) {
        return this.success((await guild.setWidgetSettings({
            channel: chan || null,
            enabled: enabled || guild.widgetEnabled || false
        }, reason || ctx.reason).catch(() => false)) !== false);
    },
});
//# sourceMappingURL=setGuildWidgetSettings.js.map