"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StickerReturnType = void 0;
const structures_1 = require("../../structures");
const array_1 = __importDefault(require("../../functions/array"));
var StickerReturnType;
(function (StickerReturnType) {
    StickerReturnType["id"] = "id";
    StickerReturnType["url"] = "url";
})(StickerReturnType || (exports.StickerReturnType = StickerReturnType = {}));
exports.default = new structures_1.NativeFunction({
    name: "$messageStickers",
    version: "1.4.0",
    description: "Retrieves all stickers of this message",
    aliases: ["$stickers"],
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The channel to pull message from",
            rest: false,
            required: true,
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
            name: "separator",
            description: "The separator to use for every sticker",
            rest: false,
            type: structures_1.ArgType.String,
            default: ", "
        },
        {
            name: "type",
            description: "The sticker type to return",
            rest: false,
            type: structures_1.ArgType.Enum,
            enum: StickerReturnType,
            default: StickerReturnType.url
        }
    ],
    output: (0, array_1.default)(),
    execute(ctx, [, message, sep, type]) {
        return this.success((message ?? ctx.message)?.stickers.map((x) => x[type || StickerReturnType.url]).join(sep ?? ", "));
    },
});
//# sourceMappingURL=messageStickers.js.map