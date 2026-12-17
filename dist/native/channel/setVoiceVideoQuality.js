"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$setVoiceVideoQuality",
    version: "1.5.0",
    description: "Sets the video quality of a voice channel, returns bool",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The channel to edit video quality",
            rest: false,
            required: true,
            type: structures_1.ArgType.Channel,
            check: (i) => i.isVoiceBased()
        },
        {
            name: "quality",
            description: "The new video quality",
            rest: false,
            required: true,
            type: structures_1.ArgType.Enum,
            enum: discord_js_1.VideoQualityMode,
        },
        {
            name: "reason",
            description: "The reason to change the video quality",
            rest: false,
            required: false,
            type: structures_1.ArgType.String
        }
    ],
    output: structures_1.ArgType.Boolean,
    async execute(ctx, [channel, quality, reason]) {
        return this.success(!!(await channel.setVideoQualityMode(quality, reason || ctx.reason).catch(ctx.noop)));
    },
});
//# sourceMappingURL=setVoiceVideoQuality.js.map