/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import array from "../../functions/array"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$botTags",
    version: "1.5.0",
    description: "Returns the client tags",
    unwrap: true,
    aliases: ["$clientTags"],
    args: [
        {
            name: "separator",
            description: "The separator to use for every tag",
            rest: false,
            type: ArgType.String,
            default: ", "
        },
    ],
    brackets: false,
    output: array<ArgType.String>(),
    execute(ctx, [sep]) {
        return this.success(ctx.client.application.tags?.join(sep ?? ", "))
    },
})