/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { BaseChannel, BaseGuildTextChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"
import { WebhookProperties, WebhookProperty } from "../../properties/webhook"
import array from "../../functions/array"

export default new NativeFunction({
    name: "$channelWebhooks",
    version: "2.3.0",
    description: "Returns all webhooks of a channel",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The channel to get its webhooks",
            rest: false,
            type: ArgType.Channel,
            required: true,
            check: (i: BaseChannel) => "fetchWebhooks" in i,
        },
        {
            name: "property",
            description: "The property to return",
            rest: false,
            type: ArgType.Enum,
            enum: WebhookProperty
        },
        {
            name: "separator",
            description: "The separator to use for every property",
            rest: false,
            type: ArgType.String,
            default: ", "
        },
    ],
    output: [
        ArgType.Json,
        array<ArgType.Unknown>()
    ],
    async execute(ctx, [channel, prop, sep]) {
        const chan = (channel ?? ctx.channel) as BaseGuildTextChannel
        const webhooks = await chan?.fetchWebhooks().catch(ctx.noop)
        if (prop && webhooks) return this.success(webhooks.map((x) => WebhookProperties[prop](x)).join(sep ?? ", "))
        return this.successJSON(webhooks)
    },
})