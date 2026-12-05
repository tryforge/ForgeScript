/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { MessageFlags } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"
import array from "../../functions/array"

export default new NativeFunction({
    name: "$messageFlags",
    version: "1.5.0",
    description: "Returns the flags of a message",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The channel to pull message from",
            rest: false,
            type: ArgType.Channel,
            required: true,
        },
        {
            name: "message ID",
            description: "The message to return its flags",
            rest: false,
            type: ArgType.Message,
            pointer: 0,
            required: true,
        },
        {
            name: "separator",
            description: "The separator to use for every flag",
            type: ArgType.String,
            required: false,
            rest: false,
            default: ", "
        },
    ],
    output: array(MessageFlags),
    execute(ctx, [, msg, sep]) {
        return this.success((msg ?? ctx.message)?.flags.toArray().join(sep ?? ", "))
    },
})