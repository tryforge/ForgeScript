/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import array from "../../functions/array"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$guildStickerIDs",
    version: "1.3.0",
    description: "Returns every sticker id of the guild",
    aliases: ["$serverStickerIDs"],
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "guild ID",
            description: "The guild to get stickers from",
            rest: false,
            required: true,
            type: ArgType.Guild,
        },
        {
            name: "separator",
            description: "The separator to use for every sticker",
            rest: false,
            type: ArgType.String,
            default: ", "
        }
    ],
    output: array<ArgType.Sticker>(),
    execute(ctx, [guild, sep]) {
        guild ??= ctx.guild!
        return this.success(guild?.stickers.cache.map((x) => x.id).join(sep ?? ", "))
    },
})