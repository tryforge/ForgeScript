/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"
import array from "../../functions/array"

export default new NativeFunction({
    name: "$channelVoiceMemberIDs",
    version: "1.4.0",
    description: "Returns the members that are connected to this voice channel",
    unwrap: true,
    aliases: [
        "$channelMemberIDs"
    ],
    output: array<ArgType.Member>(),
    brackets: false,
    args: [
        {
            name: "channel ID",
            description: "The channel to get members for",
            rest: false,
            type: ArgType.Channel,
            required: true,
        },
        {
            name: "separator",
            rest: false,
            description: "The separator to use for every id",
            required: false,
            type: ArgType.String,
            default: ", "
        }
    ],
    execute(ctx, [ch, sep]) {
        const chan = ch ?? ctx.channel
        return this.success(chan?.isVoiceBased() ? chan.members.map((x) => x.id).join(sep ?? ", ") : null)
    },
})