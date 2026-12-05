/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import array from "../../functions/array"
import { ApplicationEmojiProperties, ApplicationEmojiProperty } from "../../properties/applicationEmoji"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$getApplicationEmojis",
    version: "1.5.0",
    description: "Returns all application emojis",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "property",
            description: "The property to return for every emoji",
            rest: false,
            type: ArgType.Enum,
            enum: ApplicationEmojiProperty
        },
        {
            name: "separator",
            description: "The separator to use for every emoji property",
            rest: false,
            type: ArgType.String,
            default: ", "
        },
    ],
    output: [
        ArgType.Json,
        array<ArgType.Unknown>()
    ],
    async execute(ctx, [prop, sep]) {
        const emojis = await ctx.fetchApplicationEmojis(true)
        if (!prop) return this.successJSON(emojis)
        return this.success(emojis ? emojis.map((x) => ApplicationEmojiProperties[prop](x)).join(sep ?? ", ") : null)
    },
})