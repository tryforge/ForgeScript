/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ChannelFlags, type BaseChannel, type GuildChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$setChannelSpoiler",
    version: "2.9.0",
    description: "Sets a channel spoiler state, returns bool",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The channel to mark as spoiler",
            rest: false,
            required: true,
            type: ArgType.Channel,
            check: (i: BaseChannel) => "edit" in i,
        },
        {
            name: "state",
            description: "The state to set, omit to enable",
            rest: false,
            type: ArgType.Boolean,
            default: true
        },
    ],
    output: ArgType.Boolean,
    async execute(ctx, [channel, state]) {
        const bitfield = channel.flags?.bitfield ?? 0
        const flags = (state ?? true)
            ? bitfield | ChannelFlags.IsSpoilerChannel
            : bitfield & ~ChannelFlags.IsSpoilerChannel

        return this.success(
            !!(await (channel as GuildChannel).edit({ flags, reason: ctx.reason }).catch(ctx.noop))
        )
    },
})
