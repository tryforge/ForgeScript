/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$extensionVersion",
    version: "1.4.0",
    description: "Returns the version an extension is running on",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "name",
            description: "The extension name to retrieve its version",
            rest: false,
            required: true,
            type: ArgType.String
        }
    ],
    output: ArgType.String,
    execute(ctx, [name]) {
        return this.success(ctx.client.getExtension(name)?.version)
    }
})