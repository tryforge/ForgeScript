/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { BaseChannel, TextChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$lastPinTimestamp",
    version: "1.5.0",
    description: "Returns the latest pin timestamp of a channel",
    aliases: ["$channelLastPinTimestamp"],
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "channel ID",
            description: "The channel to pull last pin from",
            rest: false,
            required: true,
            type: ArgType.Channel,
            check: (i: BaseChannel) => "lastPinTimestamp" in i
        },
    ],
    output: ArgType.Number,
    execute(ctx, [chan]) {
        chan ??= ctx.channel
        return this.success((chan as TextChannel | null)?.lastPinTimestamp)
    },
})