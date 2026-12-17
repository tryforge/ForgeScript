"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$lastMessageID",
    version: "1.2.0",
    description: "Returns the latest message sent in a channel",
    aliases: ["$channelLastMessageID"],
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The channel to pull last message from",
            rest: false,
            required: true,
            type: structures_1.ArgType.Channel,
            check: (i) => "messages" in i
        },
        {
            name: "user ID",
            description: "The user to get its last message sent",
            rest: false,
            required: false,
            type: structures_1.ArgType.User
        }
    ],
    output: structures_1.ArgType.Message,
    async execute(ctx, [channel, user]) {
        const chan = (channel ?? ctx.channel);
        if (user) {
            const messages = await chan?.messages.fetch({ limit: 100 }).catch(ctx.noop);
            return this.success(messages ? messages.find((x) => x.author.id === user.id)?.id : null);
        }
        return this.success(chan?.lastMessageId);
    },
});
//# sourceMappingURL=lastMessageID.js.map