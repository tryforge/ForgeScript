"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$memberAddRoles",
    version: "1.0.0",
    description: "Adds roles to a member, returns bool",
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to pull member from",
            rest: false,
            type: structures_1.ArgType.Guild,
            required: true,
        },
        {
            name: "user ID",
            description: "The member to add roles to",
            rest: false,
            type: structures_1.ArgType.Member,
            required: true,
            pointer: 0,
        },
        {
            name: "roles",
            description: "The roles to add",
            rest: true,
            type: structures_1.ArgType.Role,
            pointer: 0,
        },
    ],
    output: structures_1.ArgType.Boolean,
    async execute(ctx, [, member, roles]) {
        return this.success(!!(await member.roles.add(roles, ctx.reason).catch(ctx.noop)));
    },
});
//# sourceMappingURL=memberAddRoles.js.map