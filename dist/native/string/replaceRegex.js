"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$replaceRegex",
    version: "1.0.0",
    description: "Replaces text in a string using regex",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "text",
            description: "The base text",
            rest: false,
            required: true,
            type: structures_1.ArgType.String,
        },
        {
            name: "match",
            description: "The regex to match in base",
            rest: false,
            required: true,
            type: structures_1.ArgType.String,
            pointer: 2,
        },
        {
            name: "flags",
            description: "The flags to use for the regex",
            rest: false,
            required: true,
            type: structures_1.ArgType.String,
        },
        {
            name: "new value",
            description: "The text to replace matches with",
            type: structures_1.ArgType.String,
            rest: false,
            required: true,
        },
        {
            name: "amount",
            description: "How many times to perform this replacement",
            rest: false,
            type: structures_1.ArgType.Number,
        },
    ],
    output: structures_1.ArgType.String,
    execute(ctx, [text, raw, flags, replacement, amount]) {
        amount ??= -1;
        const regex = new RegExp(raw, flags);
        if (amount === -1) {
            return this.success(text.replace(regex, replacement));
        }
        let i = 0;
        return this.success(text.replace(regex, (m) => (++i <= amount ? replacement : m)));
    },
});
//# sourceMappingURL=replaceRegex.js.map