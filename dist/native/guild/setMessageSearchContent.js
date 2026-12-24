"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$setMessageSearchContent",
    version: "2.9.0",
    description: "Sets the content filter for current guild message search",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "content",
            description: "The content to filter by",
            required: true,
            rest: false,
            type: structures_1.ArgType.String,
        },
        {
            name: "slop",
            description: "The max number of words to skip between matching tokens",
            rest: false,
            type: structures_1.ArgType.Number,
            default: 2
        },
    ],
    execute(ctx, [content, slop]) {
        ctx.messageSearch = {
            ...ctx.messageSearch,
            content,
            slop: slop || undefined
        };
        return this.success();
    },
});
//# sourceMappingURL=setMessageSearchContent.js.map