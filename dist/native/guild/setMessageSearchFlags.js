"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$setMessageSearchFlags",
    version: "2.9.0",
    description: "Sets the flags for current guild message search",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "nsfw",
            description: "Whether to include results from age-restricted channels",
            rest: false,
            type: structures_1.ArgType.Boolean,
            default: false
        },
        {
            name: "pinned",
            description: "Whether to filter by pinned messages",
            rest: false,
            type: structures_1.ArgType.Boolean,
        },
        {
            name: "mention everyone",
            description: "Whether to filter by messages including @everyone mentions",
            rest: false,
            type: structures_1.ArgType.Boolean,
        },
    ],
    execute(ctx, [includeNsfw, pinned, mentionEveryone]) {
        ctx.messageSearch = {
            ...ctx.messageSearch,
            ...(includeNsfw !== null && { includeNsfw }),
            ...(pinned !== null && { pinned }),
            ...(mentionEveryone !== null && { mentionEveryone }),
        };
        return this.success();
    },
});
//# sourceMappingURL=setMessageSearchFlags.js.map