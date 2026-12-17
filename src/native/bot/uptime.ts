/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$uptime",
    version: "1.0.0",
    description: "Returns the uptime of the client",
    aliases: [
        "$botUptime",
        "$clientUptime"
    ],
    unwrap: false,
    output: ArgType.Number,
    execute(ctx) {
        return this.success(ctx.client.uptime)
    },
})
