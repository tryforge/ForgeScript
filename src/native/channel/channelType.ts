/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ChannelType } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$channelType",
    version: "1.0.0",
    description: "Returns the type of a channel",
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "channel ID",
            description: "The channel to get its type",
            rest: false,
            type: ArgType.Channel,
            required: true,
        },
    ],
    output: ChannelType,
    execute(ctx, [chan]) {
        chan ??= ctx.channel
        return this.success(chan ? ChannelType[chan.type] : null)
    },
})
