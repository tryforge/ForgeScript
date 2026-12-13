/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ApplicationWebhookEventType } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"
import array from "../../functions/array"

export default new NativeFunction({
    name: "$botWebhookEvents",
    version: "2.2.0",
    description: "Returns the client webhook event types",
    aliases: ["$clientWebhookEvents"],
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "separator",
            description: "The separator to use for every type",
            rest: false,
            type: ArgType.String,
            default: ", "
        },
    ],
    output: array(ApplicationWebhookEventType),
    execute(ctx, [sep]) {
        return this.success(ctx.client.application.eventWebhooksTypes?.join(sep ?? ", "))
    },
})