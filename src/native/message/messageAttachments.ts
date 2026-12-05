/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { BaseChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"
import array from "../../functions/array"

export default new NativeFunction({
    name: "$messageAttachments",
    version: "1.4.0",
    description: "Retrieves all attachments of a message",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The channel to pull message from",
            rest: false,
            required: true,
            type: ArgType.Channel,
            check: (i: BaseChannel) => i.isTextBased(),
        },
        {
            name: "message ID",
            description: "The message to get its attachments",
            rest: false,
            required: true,
            type: ArgType.Message,
            pointer: 0,
        },
        {
            name: "separator",
            rest: false,
            description: "The separator to use for every attachment",
            type: ArgType.String,
            default: ", "
        }
    ],
    output: array<ArgType.Attachment>(),
    execute(ctx, [, message, sep]) {
        return this.success((message ?? ctx.message)?.attachments.map((x) => x.url).join(sep ?? ", "))
    },
})
