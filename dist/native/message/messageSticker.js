"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$messageSticker",
    version: "1.4.0",
    description: "Retrieves a sticker url from a message",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            rest: false,
            required: true,
            description: "The channel to pull message from",
            type: structures_1.ArgType.Channel,
            check: (i) => i.isTextBased(),
        },
        {
            name: "message ID",
            pointer: 0,
            description: "The message to get its stickers",
            rest: false,
            required: true,
            type: structures_1.ArgType.Message,
        },
        {
            name: "index",
            description: "The index to get sticker of",
            rest: false,
            required: true,
            type: structures_1.ArgType.Number,
        }
    ],
    output: structures_1.ArgType.Sticker,
    execute(ctx, [, message, index]) {
        return this.success((message ?? ctx.message)?.stickers.at(index ?? 0)?.url);
    },
});
//# sourceMappingURL=messageSticker.js.map