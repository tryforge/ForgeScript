/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { PollLayoutType } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$poll",
    version: "1.5.0",
    description: "Creates a new poll",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "question",
            description: "The question for the poll",
            rest: false,
            required: true,
            type: ArgType.String
        },
        {
            name: "duration",
            description: "The duration for the poll",
            rest: false,
            required: true,
            type: ArgType.Time
        },
        {
            name: "multiselect",
            description: "Whether to allow multi select",
            rest: false,
            type: ArgType.Boolean
        },
        {
            name: "layout",
            description: "The layout for this poll",
            rest: false,
            enum: PollLayoutType,
            type: ArgType.Enum
        },
    ],
    execute(ctx, [text, dur, multi, layout]) {
        ctx.container.poll = {
            answers: [],
            allowMultiselect: multi || false,
            duration: dur / 1000 / 60 / 60,
            question: { text },
            layoutType: layout || undefined
        }

        return this.success()
    }
})