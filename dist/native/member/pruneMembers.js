"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$pruneMembers",
    version: "1.5.0",
    description: "Prunes inactive members from the guild, returns number of kicked members",
    aliases: ["$prune", "$membersPrune"],
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to prune members from",
            rest: false,
            required: true,
            type: structures_1.ArgType.Guild,
        },
        {
            name: "days",
            description: "The days of inactivity required to kick",
            rest: false,
            type: structures_1.ArgType.Number,
        },
        {
            name: "dry",
            description: "Whether to perform a dry prune",
            rest: false,
            type: structures_1.ArgType.Boolean,
        },
        {
            name: "reason",
            description: "The reason for pruning members",
            rest: false,
            type: structures_1.ArgType.String,
        },
        {
            name: "roles",
            description: "The roles to include when pruning",
            rest: true,
            type: structures_1.ArgType.Role,
            pointer: 0,
        },
    ],
    output: structures_1.ArgType.Number,
    async execute(ctx, [guild, days, dry, reason, roles]) {
        return this.success((await guild.members
            .prune({
            count: true,
            days: days || 7,
            dry: dry || false,
            roles: roles.filter(Boolean),
            reason: reason || ctx.reason,
        }).catch(ctx.noop)));
    },
});
//# sourceMappingURL=pruneMembers.js.map