"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$channelUserLimit",
    version: "1.4.0",
    description: "Returns the user limit of a voice channel",
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "channel ID",
            description: "The channel to get its user limit",
            required: true,
            rest: false,
            type: structures_1.ArgType.Channel,
            check: (i) => i.isVoiceBased()
        },
    ],
    output: structures_1.ArgType.Number,
    execute(ctx, [chan]) {
        chan ??= ctx.channel;
        return this.success(chan?.isVoiceBased() ? chan.userLimit : 0);
    },
});
//# sourceMappingURL=channelUserLimit.js.map