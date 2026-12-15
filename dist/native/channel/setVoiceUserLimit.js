"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$setVoiceUserLimit",
    version: "1.4.0",
    description: "Sets the limit of users that can connect to this voice channel, returns bool",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The channel to edit user limit",
            rest: false,
            required: true,
            type: structures_1.ArgType.Channel,
            check: (i) => i.isVoiceBased()
        },
        {
            name: "limit",
            description: "The new user limit",
            rest: false,
            type: structures_1.ArgType.Number,
            required: true,
        },
        {
            name: "reason",
            description: "The reason to change the user limit",
            rest: false,
            required: false,
            type: structures_1.ArgType.String
        }
    ],
    output: structures_1.ArgType.Boolean,
    async execute(ctx, [channel, limit, reason]) {
        return this.success(!!(await channel.setUserLimit(limit, reason || ctx.reason).catch(ctx.noop)));
    },
});
//# sourceMappingURL=setVoiceUserLimit.js.map