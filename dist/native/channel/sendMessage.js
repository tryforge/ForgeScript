"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$sendMessage",
    version: "1.0.0",
    description: "Sends a message to a channel",
    aliases: ["$channelSendMessage"],
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "channel ID",
            description: "The channel to send this message to",
            required: true,
            type: structures_1.ArgType.Channel,
            rest: false,
            check: (i) => i.isSendable(),
        },
        {
            name: "content",
            description: "The content for the message",
            type: structures_1.ArgType.String,
            rest: false,
        },
        {
            name: "return message ID",
            description: "Whether to return the message id of the newly sent message",
            rest: false,
            type: structures_1.ArgType.Boolean,
        },
    ],
    output: structures_1.ArgType.Message,
    async execute(ctx, [channel, content, returnMessageID]) {
        ctx.container.content = content || undefined;
        const msg = await ctx.container.send(channel);
        return this.success(returnMessageID ? msg?.id : null);
    },
});
//# sourceMappingURL=sendMessage.js.map