"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$pollEnd",
    version: "1.5.0",
    description: "Ends an existing poll, returns bool",
    aliases: ["$endPoll"],
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The channel to get the message from",
            rest: false,
            required: true,
            type: structures_1.ArgType.TextChannel
        },
        {
            name: "message ID",
            description: "The message to get the poll",
            rest: false,
            required: true,
            type: structures_1.ArgType.Message,
            pointer: 0
        }
    ],
    output: structures_1.ArgType.Boolean,
    async execute(ctx, [, message]) {
        return this.success(!!(await (message ?? ctx.message)?.poll?.end().catch(ctx.noop)));
    },
});
//# sourceMappingURL=pollEnd.js.map