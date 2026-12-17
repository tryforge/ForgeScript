"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const NativeFunction_1 = require("../../structures/@internal/NativeFunction");
exports.default = new NativeFunction_1.NativeFunction({
    name: "$message",
    version: "1.0.0",
    description: "Retrieves arguments from a message command",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "index",
            description: "The index of the arg to get",
            type: NativeFunction_1.ArgType.Number,
            required: true,
            rest: false,
        },
        {
            name: "end index",
            description: "The end index",
            rest: false,
            type: NativeFunction_1.ArgType.Number,
        },
    ],
    output: NativeFunction_1.ArgType.String,
    execute(ctx, [index, end]) {
        if (this.hasFields) {
            return this.success(end ? ctx.args.slice(index, end).join(" ") : ctx.args[index]);
        }
        return this.success(ctx.args.join(" "));
    },
});
//# sourceMappingURL=message.js.map