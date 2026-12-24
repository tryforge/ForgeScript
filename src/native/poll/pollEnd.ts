/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$pollEnd",
    version: "1.5.0",
    description: "Ends an existing poll, returns bool",
    aliases: ["$endPoll"],
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The channel to get the message from",
            rest: false,
            required: true,
            type: ArgType.TextChannel
        },
        {
            name: "message ID",
            description: "The message to get the poll",
            rest: false,
            required: true,
            type: ArgType.Message,
            pointer: 0
        }
    ],
    output: ArgType.Boolean,
    async execute(ctx, [, message]) {
        return this.success(!!(await (message ?? ctx.message)?.poll?.end().catch(ctx.noop)))
    },
})