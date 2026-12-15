"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$stickerCreatedAt",
    version: "1.4.0",
    description: "Returns the creation timestamp of a sticker",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "sticker ID",
            description: "The sticker to pull timestamp of",
            rest: false,
            required: true,
            type: structures_1.ArgType.Sticker
        }
    ],
    output: structures_1.ArgType.Number,
    execute(ctx, [sticker]) {
        return this.success((sticker ?? ctx.sticker)?.createdTimestamp);
    },
});
//# sourceMappingURL=stickerCreatedAt.js.map