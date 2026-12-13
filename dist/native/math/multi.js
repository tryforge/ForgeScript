"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$multi",
    version: "1.0.0",
    description: "Returns the multiplication of multiple numbers",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "numbers",
            description: "The numbers to multiply",
            rest: true,
            type: structures_1.ArgType.Number,
            required: true,
        },
    ],
    output: structures_1.ArgType.Number,
    execute(ctx, [numbers]) {
        return this.success(numbers.reduce((x, y) => x * y));
    },
});
//# sourceMappingURL=multi.js.map