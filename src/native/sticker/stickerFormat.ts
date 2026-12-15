/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { StickerFormatType } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$stickerFormat",
    version: "1.4.0",
    description: "Returns the format of a sticker",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "sticker ID",
            description: "The sticker to get format of",
            rest: false,
            required: true,
            type: ArgType.Sticker
        }
    ],
    output: StickerFormatType,
    execute(ctx, [sticker]) {
        sticker ??= ctx.sticker
        return this.success(sticker ? StickerFormatType[sticker.format] : null)
    },
})