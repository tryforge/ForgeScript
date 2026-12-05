"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
const array_1 = __importDefault(require("../../functions/array"));
const EmojiRegex = /<a?:\w+:(\d+)>|([\p{Emoji_Presentation}\p{Extended_Pictographic}])/gu;
exports.default = new structures_1.NativeFunction({
    name: "$messageEmojis",
    version: "2.4.0",
    description: "Retrieves all emojis of a message",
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
            description: "The message to get its emojis",
            rest: false,
            required: true,
            type: structures_1.ArgType.Message,
            pointer: 0,
        },
        {
            name: "separator",
            description: "The separator to use for every emoji",
            type: structures_1.ArgType.String,
            rest: false,
            default: ", "
        },
        {
            name: "return ids",
            description: "Whether to return the emoji ids, excludes unicode emojis",
            rest: false,
            type: structures_1.ArgType.Boolean,
        },
    ],
    output: (0, array_1.default)(),
    execute(ctx, [, message, sep, returnIDs]) {
        return this.success([...(message ?? ctx.message)?.content.matchAll(EmojiRegex) ?? []]
            .map((x) => x[returnIDs ? 1 : 0])
            .filter(Boolean)
            .join(sep ?? ", "));
    },
});
//# sourceMappingURL=messageEmojis.js.map