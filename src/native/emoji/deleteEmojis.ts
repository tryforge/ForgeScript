/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { parseEmoji } from "discord.js"
import { ArgType, CompiledFunction, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$deleteEmojis",
    version: "1.0.0",
    description: "Deletes given emojis from a guild, returns the count of emotes deleted",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to delete emotes from",
            rest: false,
            required: true,
            type: ArgType.Guild,
        },
        {
            name: "emojis",
            description: "The emojis to delete",
            rest: true,
            required: true,
            type: ArgType.String,
        },
    ],
    output: ArgType.Number,
    async execute(ctx, [guild, emotes]) {
        let count = 0
        for (let i = 0, len = emotes.length; i < len; i++) {
            const emote = emotes[i]
            const id = CompiledFunction.CDNIdRegex.exec(emote)?.[2] ?? parseEmoji(emote)?.id ?? emote
            const success = await guild.emojis.delete(id, ctx.reason).then(() => true).catch(ctx.noop)
            if (success) count++
        }

        return this.success(count)
    },
})
