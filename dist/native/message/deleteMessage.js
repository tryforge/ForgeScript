"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$deleteMessage",
    version: "1.0.0",
    description: "Deletes given messages, returns the count of messages deleted",
    aliases: ["$deleteMessages"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The channel to delete this message from",
            rest: false,
            required: true,
            type: structures_1.ArgType.Channel,
            check: (i) => i.isTextBased(),
        },
        {
            name: "messages",
            description: "The message ids to delete",
            rest: true,
            required: true,
            type: structures_1.ArgType.String,
        },
    ],
    output: structures_1.ArgType.Number,
    async execute(ctx, [channel, messages]) {
        const ch = channel;
        if (!messages.length)
            return this.success(0);
        if (messages.length === 1) {
            try {
                await ch.messages.delete(messages[0]);
                return this.success(1);
            }
            catch (error) {
                ctx.noop(error);
                return this.success(0);
            }
        }
        const col = (await ch
            .bulkDelete(messages, true)
            .then((x) => x.size)
            .catch(ctx.noop)) ?? 0;
        return this.success(col);
    },
});
//# sourceMappingURL=deleteMessage.js.map