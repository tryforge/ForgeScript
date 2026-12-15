"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$deleteGuildApplicationCommands",
    version: "1.4.0",
    description: "Deletes all guild commands of your bot from a guild",
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "guild ID",
            description: "The guild to delete commands from",
            rest: false,
            required: true,
            type: structures_1.ArgType.Guild,
        },
    ],
    output: structures_1.ArgType.Boolean,
    async execute(ctx, [guild]) {
        return this.success(!!(await (guild ?? ctx.guild)?.commands.set([]).catch(ctx.noop)));
    },
});
//# sourceMappingURL=deleteGuildApplicationCommands.js.map