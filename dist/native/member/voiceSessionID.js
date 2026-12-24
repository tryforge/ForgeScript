"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$voiceSessionID",
    version: "2.9.0",
    description: "Returns the voice session id of a member",
    aliases: ["$memberVoiceSessionID"],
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
            description: "The member to get its voice session",
            rest: false,
            type: structures_1.ArgType.Member,
            pointer: 0,
            required: true,
        },
    ],
    output: structures_1.ArgType.String,
    execute(ctx, [, member]) {
        return this.success((member ?? ctx.member)?.voice.sessionId);
    },
});
//# sourceMappingURL=voiceSessionID.js.map