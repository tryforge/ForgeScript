/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { GatewayRequestChannelInfoField } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"
import array from "../../functions/array"

export default new NativeFunction({
    name: "$requestChannelInfo",
    version: "2.9.0",
    description: "Requests channel data for channels in a guild via gateway",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to request channels for",
            rest: false,
            required: true,
            type: ArgType.Guild
        },
        {
            name: "separator",
            description: "The separator to use for each channel",
            rest: false,
            type: ArgType.String,
            default: ", "
        },
        {
            name: "fields",
            description: "The gateway fields to request",
            rest: true,
            required: true,
            type: ArgType.Enum,
            enum: GatewayRequestChannelInfoField
        },
    ],
    output: array<ArgType.Channel>(),
    async execute(ctx, [guild, sep, fields]) {
        const channels = await guild.requestChannelInfo({ fields }).catch(ctx.noop)
        return this.success(channels?.map((x) => x.id).join(sep ?? ", "))
    },
})