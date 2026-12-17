"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$setVoiceBitrate",
    version: "1.4.0",
    description: "Sets the bitrate quality of a voice channel, returns bool",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The channel to edit bitrate",
            rest: false,
            required: true,
            type: structures_1.ArgType.Channel,
            check: (i) => i.isVoiceBased()
        },
        {
            name: "bitrate",
            description: "The new bitrate",
            rest: false,
            type: structures_1.ArgType.Number,
            required: true,
        },
        {
            name: "reason",
            description: "The reason to change the bitrate",
            rest: false,
            required: false,
            type: structures_1.ArgType.String
        }
    ],
    output: structures_1.ArgType.Boolean,
    async execute(ctx, [channel, bitrate, reason]) {
        return this.success(!!(await channel.setBitrate(bitrate, reason || ctx.reason).catch(ctx.noop)));
    },
});
//# sourceMappingURL=setVoiceBitrate.js.map