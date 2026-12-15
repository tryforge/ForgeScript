"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$removeThreadMember",
    version: "1.0.0",
    description: "Removes a member from a thread, returns bool",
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
            name: "channel ID",
            description: "The thread to remove member from",
            pointer: 0,
            rest: false,
            required: true,
            type: structures_1.ArgType.Channel,
            check: (i) => i.isThread(),
        },
        {
            name: "user ID",
            description: "The member to remove",
            pointer: 0,
            rest: false,
            required: true,
            type: structures_1.ArgType.Member,
        },
    ],
    output: structures_1.ArgType.Boolean,
    async execute(ctx, [, channel, member]) {
        return this.success(!!(await channel.members.remove(member.id).catch(ctx.noop)));
    },
});
//# sourceMappingURL=removeThreadMember.js.map