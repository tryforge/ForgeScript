"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$setMessageSearchRoleMentions",
    version: "2.9.0",
    description: "Sets the role mentions filter for current guild message search",
    aliases: ["$setMessageSearchRoleMention"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to pull roles from",
            required: true,
            rest: false,
            type: structures_1.ArgType.Guild,
        },
        {
            name: "roles",
            description: "The roles to filter by",
            required: true,
            rest: true,
            type: structures_1.ArgType.Role,
            pointer: 0
        },
    ],
    execute(ctx, [, roles]) {
        ctx.messageSearch = {
            ...ctx.messageSearch,
            mentionsRoleIds: roles
        };
        return this.success();
    },
});
//# sourceMappingURL=setMessageSearchRoleMentions.js.map