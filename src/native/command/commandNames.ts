/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ClientEvents } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"
import array from "../../functions/array"

export default new NativeFunction({
    name: "$commandNames",
    version: "1.0.6",
    description: "Returns commands with given type",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "type",
            description: "The command type to pull names from",
            rest: false,
            required: true,
            type: ArgType.String,
        },
        {
            name: "separator",
            description: "The separator to use for every name",
            rest: false,
            type: ArgType.String,
            default: ", "
        },
    ],
    output: array<ArgType.String>(),
    execute(ctx, [type, sep]) {
        return this.success(
            ctx.client.commands
                .get(type as keyof ClientEvents)
                .map((x) => x.name)
                .filter(Boolean)
                .join(sep ?? ", ")
        )
    },
})
