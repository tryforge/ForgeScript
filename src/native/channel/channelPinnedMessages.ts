/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { BaseChannel, TextBasedChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"
import array from "../../functions/array"

export default new NativeFunction({
    name: "$channelPinnedMessages",
    version: "1.5.0",
    description: "Returns the pinned messages of a channel",
    aliases: ["$pinnedMessages"],
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The channel to pull pinned messages from",
            rest: false,
            required: true,
            type: ArgType.Channel,
            check: (i: BaseChannel) => "messages" in i
        },
        {
            name: "separator",
            description: "The separator to use for each message id",
            rest: false,
            type: ArgType.String,
            default: ", "
        },
    ],
    output: array<ArgType.Message>(),
    async execute(ctx, [channel, sep]) {
        channel ??= ctx.channel
        const pins = await (channel as TextBasedChannel | null)?.messages.fetchPins().catch(ctx.noop)
        return this.success(pins ? pins.items.map((x) => x.message.id).join(sep ?? ", ") : null)
    },
})