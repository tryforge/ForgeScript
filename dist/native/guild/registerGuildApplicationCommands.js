"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$registerGuildApplicationCommands",
    version: "1.4.0",
    description: "Registers all application commands with type: 1 to a guild",
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "guild ID",
            description: "The guild to register commands to",
            rest: false,
            required: true,
            type: structures_1.ArgType.Guild,
        },
    ],
    output: structures_1.ArgType.Boolean,
    async execute(ctx, [guild]) {
        guild ??= ctx.guild;
        if (!guild)
            return this.success(false);
        return this.success(!!(await ctx.client.applicationCommands.registerGuild(guild)?.catch(ctx.noop)));
    },
});
//# sourceMappingURL=registerGuildApplicationCommands.js.map