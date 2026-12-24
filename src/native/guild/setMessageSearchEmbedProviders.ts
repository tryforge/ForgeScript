/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$setMessageSearchEmbedProviders",
    version: "2.9.0",
    description: "Sets the embed providers filter for current guild message search",
    aliases: ["$setMessageSearchEmbedProvider"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "providers",
            description: "The providers to filter by",
            required: true,
            rest: true,
            type: ArgType.String,
        },
    ],
    execute(ctx, [providers]) {
        ctx.messageSearch = {
            ...ctx.messageSearch,
            embedProviders: providers
        }
        return this.success()
    },
})
