/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$version",
    version: "1.0.0",
    description: "Returns the package version the client is using",
    aliases: ["$packageVersion"],
    unwrap: false,
    output: ArgType.String,
    execute(ctx) {
        return this.success(ctx.client.version)
    },
})
