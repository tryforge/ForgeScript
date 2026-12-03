"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$bigintMulti",
    version: "1.3.0",
    description: "Multiplies multiple bigints",
    brackets: true,
    unwrap: true,
    output: structures_1.ArgType.BigInt,
    args: [
        {
            name: "numbers",
            description: "The bigints to multiply",
            rest: true,
            type: structures_1.ArgType.BigInt,
            required: true,
        },
    ],
    execute(ctx, [numbers]) {
        return this.success(numbers.reduce((x, y) => x * y));
    },
});
//# sourceMappingURL=bigintMulti.js.map