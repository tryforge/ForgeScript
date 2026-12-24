/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$setMessageSearchChannels",
    version: "2.9.0",
    description: "Sets the channels filter for current guild message search",
    aliases: ["$setMessageSearchChannel"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "channels",
            description: "The channels to filter by",
            required: true,
            rest: true,
            type: ArgType.Channel,
        },
    ],
    execute(ctx, [channels]) {
        ctx.messageSearch = {
            ...ctx.messageSearch,
            channelIds: channels.map((x) => x.id)
        }
        return this.success()
    },
})
