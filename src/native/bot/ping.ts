/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$ping",
    version: "1.0.0",
    description: "Returns the current client ping",
    aliases: [
        "$clientPing",
        "$botPing"
    ],
    unwrap: false,
    output: ArgType.Number,
    execute(ctx) {
        return this.success(ctx.client.ws.ping)
    },
})
