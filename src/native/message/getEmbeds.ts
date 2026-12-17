/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { BaseChannel, EmbedBuilder } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"
import { EmbedProperties, EmbedProperty } from "../../properties/embed"

export default new NativeFunction({
    name: "$getEmbeds",
    version: "1.0.3",
    description: "Retrieves data of an embed, not providing any property returns embed json",
    aliases: ["$getEmbed"],
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "channel ID",
            description: "The channel to pull message from",
            rest: false,
            required: true,
            type: ArgType.Channel,
            check: (i: BaseChannel) => i.isTextBased(),
        },
        {
            name: "message ID",
            description: "The message to retrieve data from",
            rest: false,
            required: true,
            type: ArgType.Message,
            pointer: 0,
        },
        {
            name: "embed index",
            description: "The embed index to get data from",
            rest: false,
            required: false,
            type: ArgType.Number,
        },
        {
            name: "property",
            description: "The property to pull",
            rest: false,
            type: ArgType.Enum,
            enum: EmbedProperty,
            required: false,
        },
        {
            name: "field index",
            description: "The index of field to get",
            rest: false,
            type: ArgType.Number
        },
    ],
    output: ArgType.Unknown,
    execute(ctx, [, message, index, prop, fieldIndex]) {
        message ??= ctx.message

        if (typeof index !== "number")
            return this.successJSON(message?.embeds.map((x) => x.data))

        const embed = message?.embeds[index]
        if (!prop) return this.successJSON(embed)

        return this.success(EmbedProperties[prop](embed ? EmbedBuilder.from(embed) : undefined, undefined, fieldIndex))
    },
})
