"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
const MathRegex = /[^0-9%\-+./*\t\n\s()<>]/;
exports.default = new structures_1.NativeFunction({
    name: "$math",
    version: "1.0.0",
    description: "Runs a math expression, returns nothing if incorrect expression",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "expr",
            description: "The math expression to run",
            rest: false,
            type: structures_1.ArgType.String,
            required: true,
        },
    ],
    output: structures_1.ArgType.Number,
    execute(ctx, [expr]) {
        try {
            if (MathRegex.test(expr))
                return this.success();
            return this.success(eval(expr));
        }
        catch (error) {
            return this.success();
        }
    },
});
//# sourceMappingURL=math.js.map