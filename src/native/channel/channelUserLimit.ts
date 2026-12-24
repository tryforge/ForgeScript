/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { BaseChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$channelUserLimit",
    version: "1.4.0",
    description: "Returns the user limit of a voice channel",
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "channel ID",
            description: "The channel to get its user limit",
            required: true,
            rest: false,
            type: ArgType.Channel,
            check: (i: BaseChannel) => i.isVoiceBased()
        },
    ],
    output: ArgType.Number,
    execute(ctx, [chan]) {
        chan ??= ctx.channel
        return this.success(chan?.isVoiceBased() ? chan.userLimit : 0)
    },
})
