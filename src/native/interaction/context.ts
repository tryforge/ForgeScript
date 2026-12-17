/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { InteractionContextType } from "discord.js"
import { NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$context",
    version: "1.5.0",
    description: "Returns the context of this interaction",
    aliases: ["$interactionContext"],
    unwrap: false,
    output: InteractionContextType,
    execute(ctx) {
        return this.success(
            ctx.interaction && "context" in ctx.interaction
                ? InteractionContextType[ctx.interaction.context!]
                : null
        )
    },
})