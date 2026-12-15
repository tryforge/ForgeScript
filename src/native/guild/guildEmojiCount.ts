/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"
import { EmojiType } from "../emoji/emojiCount"

export default new NativeFunction({
    name: "$guildEmojiCount",
    version: "1.0.0",
    description: "Returns the emoji count of a guild",
    aliases: ["$serverEmojiCount"],
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to get emotes from",
            rest: false,
            type: ArgType.Guild,
            required: true,
        },
        {
            name: "type",
            description: "The type of the emotes to count",
            rest: false,
            type: ArgType.Enum,
            enum: EmojiType
        },
    ],
    output: ArgType.Number,
    execute(ctx, [guild, type]) {
        const emojis = (guild ?? ctx.guild)?.emojis.cache

        return this.success(
            !type
                ? emojis?.size
                : emojis?.filter((emoji) =>
                    type === EmojiType.normal
                        ? !emoji.animated
                        : type === EmojiType.animated
                            ? emoji.animated
                            : (true as never)
                ).size
        )
    },
})