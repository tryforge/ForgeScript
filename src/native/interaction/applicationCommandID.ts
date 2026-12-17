/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$applicationCommandID",
    version: "1.0.7",
    description: "Returns the id of an application command",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "name",
            description: "The name of the command to pull its id",
            rest: false,
            required: true,
            type: ArgType.String,
        },
    ],
    output: ArgType.ApplicationCommand,
    async execute(ctx, [name]) {
        if (this.hasFields) {
            const commands = await ctx.client.application.commands.fetch().catch(ctx.noop)
            return this.success(commands?.find((x) => x.name === name)?.id)
        }

        return this.success(ctx.command?.id)
    },
})
