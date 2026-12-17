"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$threadOwnerID",
    version: "2.2.0",
    description: "Returns the owner of a thread",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The thread to retrieve owner of",
            rest: false,
            required: true,
            type: structures_1.ArgType.Channel,
            check: (i) => i.isThread(),
        }
    ],
    output: structures_1.ArgType.User,
    async execute(ctx, [channel]) {
        const thread = (channel ?? ctx.channel);
        return this.success(thread?.isThread() ? thread.ownerId : null);
    },
});
//# sourceMappingURL=threadOwnerID.js.map