"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const hex_1 = require("../../functions/hex");
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$intToHex",
    version: "1.2.0",
    description: "Turns integer into a hex",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "int",
            description: "The integer to convert",
            rest: false,
            required: true,
            type: structures_1.ArgType.Number
        }
    ],
    output: structures_1.ArgType.Color,
    execute(ctx, [hex]) {
        return this.success((0, hex_1.int2hex)(hex));
    },
});
//# sourceMappingURL=intToHex.js.map