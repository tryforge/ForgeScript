"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$isBanned",
    version: "1.0.0",
    description: "Returns whether a user is banned from the guild",
    aliases: ["$memberIsBanned"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to check bans on",
            rest: false,
            required: true,
            type: structures_1.ArgType.Guild,
        },
        {
            name: "user ID",
            description: "The user to check ban status for",
            rest: false,
            type: structures_1.ArgType.User,
            required: true,
        },
    ],
    output: structures_1.ArgType.Boolean,
    async execute(ctx, [guild, user]) {
        return this.success(!!(await guild.bans.fetch(user).catch(() => false)));
    },
});
//# sourceMappingURL=isBanned.js.map