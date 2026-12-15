"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$unlockThread",
    version: "1.5.0",
    description: "Unlocks a thread, returns bool",
    aliases: ["$unlockPost"],
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The thread to unlock",
            rest: false,
            required: true,
            type: structures_1.ArgType.Channel,
            check: (i) => i.isThread(),
        },
        {
            name: "reason",
            description: "The reason to unlock this thread",
            rest: false,
            type: structures_1.ArgType.String,
        },
    ],
    output: structures_1.ArgType.Boolean,
    async execute(ctx, [channel, reason]) {
        const thread = (channel ?? ctx.channel);
        if (!thread?.isThread())
            return this.success(false);
        return this.success(!!(await thread.setLocked(false, reason || ctx.reason).catch(ctx.noop)));
    },
});
//# sourceMappingURL=unlockThread.js.map