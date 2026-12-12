"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$bigintDivide",
    version: "1.3.0",
    description: "Returns the division of multiple bigints, result is rounded towards zero",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "numbers",
            description: "The bigints to divide",
            rest: true,
            type: structures_1.ArgType.BigInt,
            required: true,
        },
    ],
    output: structures_1.ArgType.BigInt,
    execute(ctx, [numbers]) {
        return this.success(numbers.reduce((x, y) => x / y));
    },
});
//# sourceMappingURL=bigintDivide.js.map