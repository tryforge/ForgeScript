/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { TextBasedChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"
import array from "../../functions/array"

export default new NativeFunction({
    name: "$getMessageReactionUsers",
    version: "1.0.0",
    description: "Returns the user ids that have reacted to a specific emoji",
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "channel ID",
            description: "The channel the message is located",
            rest: false,
            required: true,
            type: ArgType.Channel,
            check: (i: TextBasedChannel) => i.isTextBased(),
        },
        {
            name: "message ID",
            description: "The message to get emoji users from",
            rest: false,
            type: ArgType.Message,
            pointer: 0,
            required: true,
        },
        {
            name: "emoji",
            description: "The emoji to get its users",
            required: true,
            pointer: 1,
            rest: false,
            type: ArgType.Reaction,
        },
        {
            name: "separator",
            description: "The separator to use for every user",
            rest: false,
            type: ArgType.String,
            default: ", "
        },
    ],
    output: array<ArgType.User>(),
    async execute(ctx, [, , reaction, sep]) {
        const users = new Array<string>()

        let after: string | undefined = undefined

        if (reaction.users.cache.size <= reaction.count) {
            for (; ;) {
                const bulk = await reaction.users.fetch({
                    limit: 100,
                    after
                })

                if (!bulk.size) break
                after = bulk.last()?.id
                users.push(...bulk.map((x) => x.id))
            }
        }

        return this.success(users.join(sep ?? ", "))
    },
})
