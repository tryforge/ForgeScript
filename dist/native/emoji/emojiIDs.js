"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const array_1 = __importDefault(require("../../functions/array"));
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$emojiIDs",
    description: "Returns every guild emoji id",
    version: "1.3.0",
    unwrap: true,
    brackets: false,
    output: (0, array_1.default)(),
    args: [
        {
            name: "separator",
            description: "The separator to use for every emoji",
            rest: false,
            type: structures_1.ArgType.String,
            default: ", "
        }
    ],
    execute(ctx, [sep]) {
        return this.success(ctx.client.emojis.cache.map((x) => x.id).join(sep ?? ", "));
    },
});
//# sourceMappingURL=emojiIDs.js.map