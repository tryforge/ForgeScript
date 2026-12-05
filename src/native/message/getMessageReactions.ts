/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import array from "../../functions/array"
import { ReactionProperties, ReactionProperty } from "../../properties/reaction"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$getMessageReactions",
    version: "2.2.0",
    description: "Retrieves all reactions of a message",
    aliases: ["$getReactions"],
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "channel ID",
            description: "The channel to pull message from",
            rest: false,
            required: true,
            type: ArgType.TextChannel,
        },
        {
            name: "message ID",
            description: "The message to retrieve reactions from",
            rest: false,
            required: true,
            type: ArgType.Message,
            pointer: 0,
        },
        {
            name: "property",
            description: "The property of the reactions to return",
            rest: false,
            type: ArgType.Enum,
            enum: ReactionProperty,
            default: ReactionProperty.emoji
        },
        {
            name: "separator",
            description: "The separator to use for each property",
            rest: false,
            type: ArgType.String,
            default: ", "
        },
    ],
    output: array<ArgType.Unknown>(),
    async execute(ctx, [, message, prop, sep]) {
        const reactions = (await (message ?? ctx.message)?.fetch().catch(ctx.noop))?.reactions.cache
        return this.success(reactions?.map((x) => ReactionProperties[prop || ReactionProperty.emoji](x, sep)).join(sep ?? ", "))
    },
})