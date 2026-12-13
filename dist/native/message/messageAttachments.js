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
exports.default = new structures_1.NativeFunction({
    name: "$messageAttachments",
    version: "1.4.0",
    description: "Retrieves all attachments of a message",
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
            description: "The message to get its attachments",
            rest: false,
            required: true,
            type: structures_1.ArgType.Message,
            pointer: 0,
        },
        {
            name: "separator",
            rest: false,
            description: "The separator to use for every attachment",
            type: structures_1.ArgType.String,
            default: ", "
        }
    ],
    output: (0, array_1.default)(),
    execute(ctx, [, message, sep]) {
        return this.success((message ?? ctx.message)?.attachments.map((x) => x.url).join(sep ?? ", "));
    },
});
//# sourceMappingURL=messageAttachments.js.map