"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$unarchiveThread",
    version: "1.0.0",
    description: "Unarchives a thread, returns bool",
    aliases: ["$unarchivePost"],
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The thread to unarchive",
            rest: false,
            required: true,
            type: structures_1.ArgType.Channel,
            check: (i) => i.isThread(),
        },
        {
            name: "reason",
            description: "The reason to unarchive this thread",
            rest: false,
            type: structures_1.ArgType.String,
        },
    ],
    output: structures_1.ArgType.Boolean,
    async execute(ctx, [channel, reason]) {
        const thread = (channel ?? ctx.channel);
        if (!thread?.isThread())
            return this.success(false);
        return this.success(!!(await thread.setArchived(false, reason || ctx.reason).catch(ctx.noop)));
    },
});
//# sourceMappingURL=unarchiveThread.js.map