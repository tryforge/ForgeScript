/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { GuildEmoji } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$emojiGuildID",
    version: "1.0.0",
    description: "Returns the guild id of an emoji",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "emoji ID",
            description: "The emoji to return its guild id",
            rest: false,
            type: ArgType.GuildEmoji,
            required: true,
        },
    ],
    output: ArgType.Guild,
    execute(ctx, [em]) {
        const emoji = em ?? ctx.emoji
        return this.success(emoji instanceof GuildEmoji ? emoji.guild.id : null)
    },
})