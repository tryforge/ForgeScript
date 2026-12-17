"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$voiceID",
    version: "1.0.3",
    description: "Returns the voice channel id a member is connected to",
    aliases: ["$memberVoiceID"],
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "guild ID",
            description: "The guild to pull member from",
            required: true,
            rest: false,
            type: structures_1.ArgType.Guild,
        },
        {
            name: "user ID",
            description: "The member to get its voice channel",
            rest: false,
            type: structures_1.ArgType.Member,
            pointer: 0,
            required: true,
        },
    ],
    output: structures_1.ArgType.Channel,
    execute(ctx, [, member]) {
        return this.success((member ?? ctx.member)?.voice.channelId);
    },
});
//# sourceMappingURL=voiceID.js.map