"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$parseInt",
    version: "1.2.0",
    description: "Converts a string to an integer",
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "value",
            description: "The number to parse",
            rest: false,
            required: true,
            type: structures_1.ArgType.String
        },
        {
            name: "radix",
            description: "The radix to use for the parser",
            rest: false,
            required: false,
            type: structures_1.ArgType.Number
        }
    ],
    output: structures_1.ArgType.Number,
    execute(ctx, [val, radix]) {
        return this.success(parseInt(val, radix ?? undefined));
    },
});
//# sourceMappingURL=parseInt.js.map