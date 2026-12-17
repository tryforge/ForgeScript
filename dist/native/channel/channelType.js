"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$channelType",
    version: "1.0.0",
    description: "Returns the type of a channel",
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "channel ID",
            description: "The channel to get its type",
            rest: false,
            type: structures_1.ArgType.Channel,
            required: true,
        },
    ],
    output: discord_js_1.ChannelType,
    execute(ctx, [chan]) {
        chan ??= ctx.channel;
        return this.success(chan ? discord_js_1.ChannelType[chan.type] : null);
    },
});
//# sourceMappingURL=channelType.js.map