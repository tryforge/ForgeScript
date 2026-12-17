"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$applicationCommandOptions",
    version: "1.5.0",
    description: "Returns the options of an application command in JSON format",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "command ID",
            description: "The application command to pull its options",
            rest: false,
            required: true,
            type: structures_1.ArgType.ApplicationCommand,
        },
    ],
    output: structures_1.ArgType.Json,
    execute(ctx, [command]) {
        return this.successJSON((command ?? ctx.command)?.options);
    },
});
//# sourceMappingURL=applicationCommandOptions.js.map