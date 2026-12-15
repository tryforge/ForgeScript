/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$stickerRawData",
    version: "1.5.0",
    description: "Returns the raw data of a sticker",
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "sticker ID",
            description: "The sticker to get raw data from",
            rest: false,
            required: true,
            type: ArgType.Sticker,
        },
    ],
    output: ArgType.Json,
    execute(ctx, [sticker]) {
        return this.successJSON((sticker ?? ctx.sticker)?.toJSON())
    },
})