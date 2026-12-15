/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { BaseChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"
import array from "../../functions/array"

export enum StickerReturnType {
    id = "id",
    url = "url"
}

export default new NativeFunction({
    name: "$messageStickers",
    version: "1.4.0",
    description: "Retrieves all stickers of a message",
    aliases: ["$stickers"],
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
            pointer: 0,
            description: "The message to get its stickers",
            rest: false,
            required: true,
            type: ArgType.Message,
        },
        {
            name: "separator",
            description: "The separator to use for every sticker",
            rest: false,
            type: ArgType.String,
            default: ", "
        },
        {
            name: "type",
            description: "The sticker type to return",
            rest: false,
            type: ArgType.Enum,
            enum: StickerReturnType,
            default: StickerReturnType.url
        }
    ],
    output: array<ArgType.Sticker>(),
    execute(ctx, [, message, sep, type]) {
        return this.success(
            (message ?? ctx.message)?.stickers.map((x) => x[type || StickerReturnType.url]).join(sep ?? ", ")
        )
    },
})