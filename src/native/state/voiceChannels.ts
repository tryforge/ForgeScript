/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { VoiceChannelProperties, VoiceChannelProperty } from "../../properties/voiceChannel"
import { ArgType, NativeFunction } from "../../structures"
import array from "../../functions/array"

export default new NativeFunction({
    name: "$voiceChannels",
    version: "2.9.0",
    description: "Retrieves data from an event whose context was a voice channels info event",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "property",
            description: "The property to pull",
            rest: false,
            type: ArgType.Enum,
            enum: VoiceChannelProperty,
            required: true,
        },
        {
            name: "separator",
            description: "The separator to use for every property",
            rest: false,
            type: ArgType.String,
            default: ", "
        },
    ],
    output: array<ArgType.Unknown>(),
    execute(ctx, [prop, sep]) {
        return this.success(
            ctx.states?.voiceChannels?.new?.map((x) => VoiceChannelProperties[prop](x, sep)).join(sep ?? ", ")
        )
    },
})