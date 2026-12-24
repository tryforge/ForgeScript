"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$setMessageSearchEmbedProviders",
    version: "2.9.0",
    description: "Sets the embed providers filter for current guild message search",
    aliases: ["$setMessageSearchEmbedProvider"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "providers",
            description: "The providers to filter by",
            required: true,
            rest: true,
            type: structures_1.ArgType.String,
        },
    ],
    execute(ctx, [providers]) {
        ctx.messageSearch = {
            ...ctx.messageSearch,
            embedProviders: providers
        };
        return this.success();
    },
});
//# sourceMappingURL=setMessageSearchEmbedProviders.js.map