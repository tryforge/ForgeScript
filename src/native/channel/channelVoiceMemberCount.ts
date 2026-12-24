/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { BaseChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$channelVoiceMemberCount",
    version: "1.4.0",
    description: "Returns the member count that are connected to this voice channel",
    aliases: ["$channelMemberCount"],
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "channel ID",
            description: "The channel to get members for",
            required: true,
            rest: false,
            type: ArgType.Channel,
            check: (i: BaseChannel) => i.isVoiceBased()
        }
    ],
    output: ArgType.Number,
    execute(ctx, [chan]) {
        chan ??= ctx.channel
        return this.success(chan?.isVoiceBased() ? chan.members.size : null)
    },
})
