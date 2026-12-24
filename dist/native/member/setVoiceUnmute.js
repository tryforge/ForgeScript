"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$setVoiceUnmute",
    version: "1.4.0",
    description: "Unmutes a member from a voice channel, returns bool",
    aliases: ["$voiceUnmute", "$memberVoiceUnmute"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to pull member from",
            rest: false,
            required: true,
            type: structures_1.ArgType.Guild
        },
        {
            name: "user ID",
            description: "The user to unmute",
            rest: false,
            required: true,
            type: structures_1.ArgType.Member,
            pointer: 0,
        },
        {
            name: "reason",
            description: "The reason to unmute this user",
            rest: false,
            required: false,
            type: structures_1.ArgType.String
        }
    ],
    output: structures_1.ArgType.Boolean,
    async execute(ctx, [, member, reason]) {
        return this.success(!!(await member.voice.setMute(false, reason || ctx.reason).catch(ctx.noop)));
    },
});
//# sourceMappingURL=setVoiceUnmute.js.map