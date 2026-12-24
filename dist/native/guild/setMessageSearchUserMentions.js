"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$setMessageSearchUserMentions",
    version: "2.9.0",
    description: "Sets the user mentions filter for current guild message search",
    aliases: ["$setMessageSearchUserMention"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "users",
            description: "The users to filter by",
            required: true,
            rest: true,
            type: structures_1.ArgType.User,
        },
    ],
    execute(ctx, [users]) {
        ctx.messageSearch = {
            ...ctx.messageSearch,
            mentions: users
        };
        return this.success();
    },
});
//# sourceMappingURL=setMessageSearchUserMentions.js.map