"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const lodash_1 = require("lodash");
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$toTitleCase",
    version: "1.0.6",
    description: "Converts a string to title case",
    brackets: true,
    output: structures_1.ArgType.String,
    unwrap: true,
    args: [
        {
            name: "message",
            description: "The string to turn title case",
            rest: false,
            required: true,
            type: structures_1.ArgType.String,
        },
    ],
    execute(ctx, [message]) {
        return this.success(message.split(/ +/).map((x) => (0, lodash_1.capitalize)(x)).join(" "));
    },
});
//# sourceMappingURL=toTitleCase.js.map