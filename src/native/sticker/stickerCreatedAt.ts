/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$stickerCreatedAt",
    version: "1.4.0",
    description: "Returns the creation timestamp of a sticker",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "sticker ID",
            description: "The sticker to pull timestamp of",
            rest: false,
            required: true,
            type: ArgType.Sticker
        }
    ],
    output: ArgType.Number,
    execute(ctx, [sticker]) {
        return this.success((sticker ?? ctx.sticker)?.createdTimestamp)
    },
})