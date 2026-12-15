"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$setChannelSpoiler",
    version: "2.9.0",
    description: "Sets a channel spoiler state, returns bool",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The channel to mark as spoiler",
            rest: false,
            required: true,
            type: structures_1.ArgType.Channel,
            check: (i) => "edit" in i,
        },
        {
            name: "state",
            description: "The state to set, omit to enable",
            rest: false,
            type: structures_1.ArgType.Boolean,
            default: true
        },
    ],
    output: structures_1.ArgType.Boolean,
    async execute(ctx, [channel, state]) {
        const bitfield = channel.flags?.bitfield ?? 0;
        const flags = (state ?? true)
            ? bitfield | discord_js_1.ChannelFlags.IsSpoilerChannel
            : bitfield & ~discord_js_1.ChannelFlags.IsSpoilerChannel;
        return this.success(!!(await channel.edit({ flags, reason: ctx.reason }).catch(ctx.noop)));
    },
});
//# sourceMappingURL=setChannelSpoiler.js.map