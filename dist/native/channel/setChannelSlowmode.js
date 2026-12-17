"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$setChannelSlowmode",
    version: "1.0.0",
    description: "Sets a channel slowmode, returns bool",
    brackets: true,
    unwrap: true,
    output: structures_1.ArgType.Boolean,
    args: [
        {
            name: "channel ID",
            description: "The channel to set slowmode for",
            rest: false,
            check: (i) => "setRateLimitPerUser" in i,
            type: structures_1.ArgType.Channel,
            required: true,
        },
        {
            name: "seconds",
            description: "The number of seconds per message, omit to clear",
            rest: false,
            type: structures_1.ArgType.Number,
            default: 0
        },
    ],
    async execute(ctx, [channel, seconds]) {
        return this.success(!!(await channel.setRateLimitPerUser(seconds || 0, ctx.reason).catch(ctx.noop)));
    },
});
//# sourceMappingURL=setChannelSlowmode.js.map