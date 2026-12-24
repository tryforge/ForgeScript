"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$setMessageSearchAuthorTypes",
    version: "2.9.0",
    description: "Sets the author types filter for current guild message search",
    aliases: ["$setMessageSearchAuthorType"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "types",
            description: "The author types to filter by",
            required: true,
            rest: true,
            type: structures_1.ArgType.Enum,
            enum: discord_js_1.MessageSearchAuthorType
        },
    ],
    execute(ctx, [types]) {
        ctx.messageSearch = {
            ...ctx.messageSearch,
            authorTypes: types
        };
        return this.success();
    },
});
//# sourceMappingURL=setMessageSearchAuthorTypes.js.map