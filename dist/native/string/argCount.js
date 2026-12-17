"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$argCount",
    version: "1.0.0",
    description: "Counts the number of args in a message",
    aliases: ["$argsCount"],
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "text",
            description: "The text to count arguments from",
            required: true,
            rest: false,
            type: structures_1.ArgType.String,
        },
    ],
    output: structures_1.ArgType.Number,
    execute(ctx, [text]) {
        if (this.hasFields) {
            const trimmed = text?.trim();
            return this.success(trimmed ? trimmed.split(/ +/).length : 0);
        }
        return this.success(ctx.args.length);
    },
});
//# sourceMappingURL=argCount.js.map