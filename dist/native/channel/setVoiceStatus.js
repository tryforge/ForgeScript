"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$setVoiceStatus",
    version: "2.9.0",
    description: "Sets the custom status of a voice channel, returns bool",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The channel to edit status",
            rest: false,
            required: true,
            type: structures_1.ArgType.Channel,
            check: (i) => i.type === discord_js_1.ChannelType.GuildVoice
        },
        {
            name: "status",
            description: "The new custom status, leave empty to clear",
            rest: false,
            type: structures_1.ArgType.String,
        },
        {
            name: "reason",
            description: "The reason to change the status",
            rest: false,
            type: structures_1.ArgType.String
        }
    ],
    output: structures_1.ArgType.Boolean,
    async execute(ctx, [channel, status, reason]) {
        return this.success(!!(await channel.setStatus(status, reason || ctx.reason).then(() => true).catch(ctx.noop)));
    },
});
//# sourceMappingURL=setVoiceStatus.js.map