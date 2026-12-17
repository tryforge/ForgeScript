/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$mentionedChannelCount",
    version: "1.3.0",
    description: "Returns the mentioned channel count",
    aliases: ["$mentionedChannelsCount"],
    unwrap: false,
    output: ArgType.Number,
    execute(ctx) {
        return this.success(ctx.message?.mentions.channels.size)
    },
})
