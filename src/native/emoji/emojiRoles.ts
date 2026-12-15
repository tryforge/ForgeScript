/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { GuildEmoji } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"
import array from "../../functions/array"

export default new NativeFunction({
    name: "$emojiRoles",
    version: "1.0.0",
    description: "Returns the role ids that can use this emote",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "emoji ID",
            description: "The emoji to return its roles",
            rest: false,
            type: ArgType.GuildEmoji,
            required: true,
        },
        {
            name: "separator",
            description: "The separator to use for every role",
            rest: false,
            type: ArgType.String,
            default: ", "
        },
    ],
    output: array<ArgType.Role>(),
    execute(ctx, [em, sep]) {
        const emoji = em ?? ctx.emoji
        return this.success(
            emoji instanceof GuildEmoji
                ? emoji.roles.cache.map((x) => x.id).join(sep ?? ", ")
                : null
        )
    },
})