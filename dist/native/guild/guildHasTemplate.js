"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$guildHasTemplate",
    version: "1.5.0",
    description: "Returns whether this guild has a template",
    aliases: ["$hasGuildTemplate"],
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "guild ID",
            description: "The guild to check for template",
            rest: false,
            required: true,
            type: structures_1.ArgType.Guild
        },
    ],
    output: structures_1.ArgType.Boolean,
    async execute(ctx, [guild]) {
        return this.success(!!(await (guild ?? ctx.guild)?.fetchTemplates().catch(ctx.noop))?.size);
    },
});
//# sourceMappingURL=guildHasTemplate.js.map