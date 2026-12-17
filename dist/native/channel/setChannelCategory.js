"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$setChannelCategory",
    version: "1.5.0",
    description: "Sets a channel's category, returns bool",
    aliases: ["$setChannelParent"],
    brackets: true,
    unwrap: true,
    output: structures_1.ArgType.Boolean,
    args: [
        {
            name: "channel ID",
            description: "The channel to set its category",
            rest: false,
            check: (i) => "setParent" in i,
            type: structures_1.ArgType.Channel,
            required: true,
        },
        {
            name: "category ID",
            description: "The category to set, omit to clear",
            rest: false,
            type: structures_1.ArgType.Channel,
            check: (i) => i.type === discord_js_1.ChannelType.GuildCategory
        },
    ],
    async execute(ctx, [channel, parent]) {
        return this.success(!!(await channel.setParent(parent || null, {
            reason: ctx.reason
        }).catch(ctx.noop)));
    },
});
//# sourceMappingURL=setChannelCategory.js.map