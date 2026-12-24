/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$isVoiceBased",
    version: "2.9.0",
    description: "Returns whether the channel is voice based",
    aliases: ["$channelIsVoiceBased"],
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "channel ID",
            description: "The channel to check",
            rest: false,
            type: ArgType.Channel,
            required: true,
        },
    ],
    output: ArgType.Boolean,
    execute(ctx, [channel]) {
        return this.success(!!(channel ?? ctx.channel)?.isVoiceBased())
    },
})
