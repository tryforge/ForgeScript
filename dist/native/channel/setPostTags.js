"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$setPostTags",
    version: "2.5.0",
    description: "Sets tags to a forum post, returns bool",
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "channel ID",
            description: "The post to set tags on",
            rest: false,
            required: true,
            type: structures_1.ArgType.Channel,
            check: (i) => i.isThread(),
        },
        {
            name: "reason",
            description: "The reason for setting post tags",
            rest: false,
            type: structures_1.ArgType.String,
        },
        {
            name: "tags",
            description: "The tags for the post",
            rest: true,
            type: structures_1.ArgType.String,
        }
    ],
    output: structures_1.ArgType.Boolean,
    async execute(ctx, [channel, reason, tags]) {
        return this.success(!!(await channel.setAppliedTags(tags, reason || ctx.reason).catch(ctx.noop)));
    },
});
//# sourceMappingURL=setPostTags.js.map