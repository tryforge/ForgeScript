/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$hasExtension",
    version: "1.2.0",
    description: "Checks whether client has an extension",
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "name",
            description: "The extension name to check for",
            rest: false,
            required: true,
            type: ArgType.String
        }
    ],
    output: ArgType.Boolean,
    execute(ctx, [ext]) {
        return this.success(
            !!ctx.client.options.extensions?.some((x) => x.name === ext || x.constructor.name === ext)
        )
    },
})