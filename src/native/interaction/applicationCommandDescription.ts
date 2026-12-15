/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$applicationCommandDescription",
    version: "1.0.7",
    description: "Returns the description of an application command",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "command ID",
            description: "The application command to pull its description",
            rest: false,
            required: true,
            type: ArgType.ApplicationCommand,
        },
    ],
    output: ArgType.String,
    execute(ctx, [command]) {
        return this.success((command ?? ctx.command)?.description)
    },
})
