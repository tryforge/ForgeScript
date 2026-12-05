/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { BaseChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"
import array from "../../functions/array"

const EmojiRegex = /<a?:\w+:(\d+)>|([\p{Emoji_Presentation}\p{Extended_Pictographic}])/gu

export default new NativeFunction({
    name: "$messageEmojis",
    version: "2.4.0",
    description: "Retrieves all emojis of a message",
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
            description: "The message to get its emojis",
            rest: false,
            required: true,
            type: ArgType.Message,
            pointer: 0,
        },
        {
            name: "separator",
            description: "The separator to use for every emoji",
            type: ArgType.String,
            rest: false,
            default: ", "
        },
        {
            name: "return ids",
            description: "Whether to return the emoji ids, excludes unicode emojis",
            rest: false,
            type: ArgType.Boolean,
        },
    ],
    output: array<ArgType.Emoji>(),
    execute(ctx, [, message, sep, returnIDs]) {
        return this.success(
            [...(message ?? ctx.message)?.content.matchAll(EmojiRegex) ?? []]
                .map((x) => x[returnIDs ? 1 : 0])
                .filter(Boolean)
                .join(sep ?? ", ")
        )
    },
})