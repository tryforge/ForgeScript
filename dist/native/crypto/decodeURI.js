"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$decodeURI",
    version: "1.0.0",
    description: "Decodes a full url encoded with $encodeURI, keeping escaped url syntax characters such as %2F as is",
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
        return this.success(decodeURI(text));
    },
});
//# sourceMappingURL=decodeURI.js.map