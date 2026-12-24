"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$setMessageSearchRepliedMessages",
    version: "2.9.0",
    description: "Sets the replied messages filter for current guild message search",
    aliases: ["$setMessageSearchRepliedMessage"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "messages",
            description: "The messages to filter by",
            required: true,
            rest: true,
            type: structures_1.ArgType.String,
        },
    ],
    execute(ctx, [messages]) {
        ctx.messageSearch = {
            ...ctx.messageSearch,
            repliedToMessageIds: messages
        };
        return this.success();
    },
});
//# sourceMappingURL=setMessageSearchRepliedMessages.js.map