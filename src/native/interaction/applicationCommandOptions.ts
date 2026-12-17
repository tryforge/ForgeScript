/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$applicationCommandOptions",
    version: "1.5.0",
    description: "Returns the options of an application command in JSON format",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "command ID",
            description: "The application command to pull its options",
            rest: false,
            required: true,
            type: ArgType.ApplicationCommand,
        },
    ],
    output: ArgType.Json,
    execute(ctx, [command]) {
        return this.successJSON((command ?? ctx.command)?.options)
    },
})
