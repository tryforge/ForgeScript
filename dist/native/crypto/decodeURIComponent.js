"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$decodeURIComponent",
    version: "1.0.0",
    description: "Decodes a url part encoded with $encodeURIComponent, including escaped / ? & = #",
    brackets: true,
    unwrap: true,
    output: structures_1.ArgType.String,
    args: [
        {
            name: "text",
            description: "The text to decode",
            rest: false,
            required: true,
            type: structures_1.ArgType.String,
        },
    ],
    execute(ctx, [text]) {
        return this.success(decodeURIComponent(text));
    },
});
//# sourceMappingURL=decodeURIComponent.js.map