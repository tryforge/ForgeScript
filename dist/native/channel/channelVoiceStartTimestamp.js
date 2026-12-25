"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$channelVoiceStartTimestamp",
    version: "2.9.0",
    description: "Returns the start timestamp of a voice channel",
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "channel ID",
            description: "The channel to get its start timestamp",
            rest: false,
            required: true,
            type: structures_1.ArgType.Channel,
            check: (i) => i.type === discord_js_1.ChannelType.GuildVoice
        },
    ],
    output: structures_1.ArgType.Number,
    execute(ctx, [chan]) {
        chan ??= ctx.channel;
        return this.success(chan instanceof discord_js_1.VoiceChannel ? chan.voiceStartTimestamp : null);
    },
});
//# sourceMappingURL=channelVoiceStartTimestamp.js.map