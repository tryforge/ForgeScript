"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$applicationCommandDescription",
    version: "1.0.7",
    description: "Returns the description of an application command",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "command ID",
            description: "The application command to pull its description",
            rest: false,
            required: true,
            type: structures_1.ArgType.ApplicationCommand,
        },
    ],
    output: structures_1.ArgType.String,
    execute(ctx, [command]) {
        return this.success((command ?? ctx.command)?.description);
    },
});
//# sourceMappingURL=applicationCommandDescription.js.map