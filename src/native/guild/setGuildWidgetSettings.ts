/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { BaseChannel, CategoryChannel, ForumChannel, GuildChannel, MediaChannel, NewsChannel, StageChannel, TextChannel, VoiceBasedChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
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
            type: ArgType.Guild,
        },
        {
            name: "channel ID",
            description: "The invite channel for the widget",
            rest: false,
            type: ArgType.Channel,
            pointer: 0,
            check: (i: BaseChannel) => (i instanceof GuildChannel && !(i instanceof StageChannel) && !(i instanceof CategoryChannel))
        },
        {
            name: "enabled",
            description: "Whether to enable the widget",
            rest: false,
            type: ArgType.Boolean,
        },
        {
            name: "reason",
            description: "The reason for this action",
            rest: false,
            type: ArgType.String,
        },
    ],
    output: ArgType.Boolean,
    async execute(ctx, [guild, chan, enabled, reason]) {
        return this.success((await guild.setWidgetSettings(
            {
                channel: chan as NewsChannel | TextChannel | ForumChannel | MediaChannel | VoiceBasedChannel || null,
                enabled: enabled || guild.widgetEnabled || false
            },
            reason || ctx.reason
        ).catch(() => false)) !== false)
    },
})