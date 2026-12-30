"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$base",
    version: "1.1.0",
    description: "Converts a number from one base to another",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "number",
            description: "The target number for conversion",
            rest: false,
            required: true,
            type: structures_1.ArgType.String,
        },
        {
            name: "to",
            description: "The target base",
            rest: false,
            required: true,
            type: structures_1.ArgType.Number,
        },
        {
            name: "from",
            description: "The source base",
            rest: false,
            type: structures_1.ArgType.Number,
        },
    ],
    output: [
        structures_1.ArgType.Number,
        structures_1.ArgType.String
    ],
    execute(ctx, [n, to, from]) {
        return this.success(parseInt(n, from ?? 10).toString(to));
    },
});
//# sourceMappingURL=base.js.map