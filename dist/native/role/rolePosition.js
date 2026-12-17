"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$rolePosition",
    version: "1.0.0",
    description: "Returns the position of a role",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to pull role from",
            rest: false,
            type: structures_1.ArgType.Guild,
            required: true,
        },
        {
            name: "role ID",
            description: "The role to return its position",
            rest: false,
            type: structures_1.ArgType.Role,
            pointer: 0,
            required: true,
        },
        {
            name: "asc order",
            description: "Whether to count roles in ascending order (top to bottom)",
            rest: false,
            type: structures_1.ArgType.Boolean,
        },
    ],
    output: structures_1.ArgType.Number,
    execute(ctx, [guild, role, asc]) {
        guild ??= ctx.guild;
        role ??= ctx.role;
        return this.success(guild && role
            ? (asc ? guild.roles.cache.size - role.position : role.position)
            : null);
    },
});
//# sourceMappingURL=rolePosition.js.map