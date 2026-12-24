"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$setMessageSearchEmbedTypes",
    version: "2.9.0",
    description: "Sets the embed types filter for current guild message search",
    aliases: ["$setMessageSearchEmbedType"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "types",
            description: "The embed types to filter by",
            required: true,
            rest: true,
            type: structures_1.ArgType.Enum,
            enum: discord_js_1.MessageSearchEmbedType
        },
    ],
    execute(ctx, [types]) {
        ctx.messageSearch = {
            ...ctx.messageSearch,
            embedTypes: types
        };
        return this.success();
    },
});
//# sourceMappingURL=setMessageSearchEmbedTypes.js.map