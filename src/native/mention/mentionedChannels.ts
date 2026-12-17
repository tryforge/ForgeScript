/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import array from "../../functions/array"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$mentionedChannels",
    version: "1.0.0",
    description: "Returns the mentioned channels",
    aliases: ["$mentionedChannel"],
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "index",
            description: "The index of the channel",
            rest: false,
            type: ArgType.Number,
            required: true,
        },
        {
            name: "return channel",
            description: "Whether to return current channel if not found",
            rest: false,
            type: ArgType.Boolean,
        },
    ],
    output: array<ArgType.Channel>(),
    execute(ctx, [index, rt]) {
        const id: string | undefined = this.hasFields
            ? ctx.message?.mentions.channels.at(index!)?.id
            : ctx.message?.mentions.channels.map((x) => x.id).join(", ")

        return this.success(id ?? (rt ? ctx.channel?.id : null))
    },
})
