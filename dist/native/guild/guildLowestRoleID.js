"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$guildLowestRoleID",
    version: "1.5.0",
    description: "Returns the lowest role id of a guild",
    aliases: ["$serverLowestRoleID"],
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to retrieve its lowest role",
            rest: false,
            required: true,
            type: structures_1.ArgType.Guild,
        },
    ],
    output: structures_1.ArgType.Role,
    execute(ctx, [guild]) {
        guild ??= ctx.guild;
        const lowest = guild?.roles.cache
            .filter((x) => x.id !== guild.id)
            .sort((a, b) => a.position - b.position)
            .first();
        return this.success(lowest?.id ?? guild?.id);
    },
});
//# sourceMappingURL=guildLowestRoleID.js.map