/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { StickerType } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$stickerType",
    version: "1.4.0",
    description: "Returns the type of a sticker",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "sticker ID",
            description: "The sticker to get type of",
            rest: false,
            required: true,
            type: ArgType.Sticker
        }
    ],
    output: StickerType,
    execute(ctx, [sticker]) {
        sticker ??= ctx.sticker
        return this.success(sticker?.type ? StickerType[sticker.type] : null)
    },
})