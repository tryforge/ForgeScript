/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$stickerGuildID",
    version: "1.4.0",
    description: "Returns the guild id of a sticker",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "sticker ID",
            description: "The sticker to pull guild of",
            rest: false,
            required: true,
            type: ArgType.Sticker
        }
    ],
    output: ArgType.Guild,
    execute(ctx, [sticker]) {
        return this.success((sticker ?? ctx.sticker)?.guildId)
    },
})