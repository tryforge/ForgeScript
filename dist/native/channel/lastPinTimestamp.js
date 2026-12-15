"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$lastPinTimestamp",
    version: "1.5.0",
    description: "Returns the latest pin timestamp of a channel",
    aliases: ["$channelLastPinTimestamp"],
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "channel ID",
            description: "The channel to pull last pin from",
            rest: false,
            required: true,
            type: structures_1.ArgType.Channel,
            check: (i) => "lastPinTimestamp" in i
        },
    ],
    output: structures_1.ArgType.Number,
    execute(ctx, [chan]) {
        chan ??= ctx.channel;
        return this.success(chan?.lastPinTimestamp);
    },
});
//# sourceMappingURL=lastPinTimestamp.js.map