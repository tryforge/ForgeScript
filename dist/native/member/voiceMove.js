"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$voiceMove",
    version: "1.4.0",
    description: "Moves a member from a voice channel, returns bool",
    aliases: ["$memberVoiceMove"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to pull member from",
            rest: false,
            required: true,
            type: structures_1.ArgType.Guild,
        },
        {
            name: "user ID",
            description: "The user to move",
            rest: false,
            required: true,
            type: structures_1.ArgType.Member,
            pointer: 0,
        },
        {
            name: "channel ID",
            description: "The voice channel to move this user to, disconnects the user if empty",
            rest: false,
            required: false,
            type: structures_1.ArgType.Channel,
            pointer: 0,
            check: (i) => i.isVoiceBased()
        },
        {
            name: "reason",
            description: "The reason for moving the user",
            rest: false,
            type: structures_1.ArgType.String,
        }
    ],
    output: structures_1.ArgType.Boolean,
    async execute(ctx, [, member, voice, reason]) {
        return this.success(!!(await member.voice.setChannel(voice, reason || ctx.reason).catch(ctx.noop)));
    },
});
//# sourceMappingURL=voiceMove.js.map