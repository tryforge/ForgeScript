/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { BaseChannel, CategoryChannel, ChannelType, GuildChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$setChannelCategory",
    version: "1.5.0",
    description: "Sets a channel's category, returns bool",
    aliases: ["$setChannelParent"],
    brackets: true,
    unwrap: true,
    output: ArgType.Boolean,
    args: [
        {
            name: "channel ID",
            description: "The channel to set its category",
            rest: false,
            check: (i: BaseChannel) => "setParent" in i,
            type: ArgType.Channel,
            required: true,
        },
        {
            name: "category ID",
            description: "The category to set, omit to clear",
            rest: false,
            type: ArgType.Channel,
            check: (i: BaseChannel) => i.type === ChannelType.GuildCategory
        },
    ],
    async execute(ctx, [channel, parent]) {
        return this.success(!!(await (channel as GuildChannel).setParent(parent as CategoryChannel || null, {
            reason: ctx.reason
        }).catch(ctx.noop)))
    },
})