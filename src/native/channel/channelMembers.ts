/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { Collection, GuildMember } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"
import array from "../../functions/array"

export default new NativeFunction({
    name: "$channelMembers",
    version: "1.5.0",
    description: "Returns the members of a channel",
    unwrap: true,
    output: array<ArgType.Member>(),
    brackets: false,
    args: [
        {
            name: "channel ID",
            description: "The channel to get its members",
            rest: false,
            required: true,
            type: ArgType.Channel,
        },
        {
            name: "separator",
            description: "The separator to use for each member",
            rest: false,
            type: ArgType.String,
            default: ", "
        },
    ],
    execute(ctx, [ch, sep]) {
        const chan = ch ?? ctx.channel
        return this.success(
            chan && "members" in chan
                ? (chan.members as Collection<string, GuildMember>)?.map(member => member.id).join(sep ?? ", ")
                : null
        )
    },
})