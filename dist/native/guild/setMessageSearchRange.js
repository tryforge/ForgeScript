"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$setMessageSearchRange",
    version: "2.9.0",
    description: "Sets the message range filter for current guild message search",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "min ID",
            description: "The min message ID to filter by",
            rest: false,
            type: structures_1.ArgType.String,
        },
        {
            name: "max ID",
            description: "The max message ID to filter by",
            rest: false,
            type: structures_1.ArgType.String,
        },
    ],
    execute(ctx, [minId, maxId]) {
        ctx.messageSearch = {
            ...ctx.messageSearch,
            ...(minId && { minId }),
            ...(maxId && { maxId })
        };
        return this.success();
    },
});
//# sourceMappingURL=setMessageSearchRange.js.map