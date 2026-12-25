/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ComponentType, ContainerBuilder, TextDisplayBuilder } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"
import { addActionRow, isInsideExclusiveComponent } from "../../functions/components"

export default new NativeFunction({
    name: "$addTextDisplay",
    version: "2.4.0",
    description: "Adds a new text display component",
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "content",
            description: "The content of this text display",
            rest: false,
            required: true,
            type: ArgType.String,
        },
    ],
    execute(ctx, [content]) {
        if (isInsideExclusiveComponent(ctx)) return this.success()

        addActionRow(ctx)
        const comp = ctx.container.components.at(-1)
        const item = ctx.component.collapsible?.item
        const text = new TextDisplayBuilder().setContent(content)

        if (ctx.container.modal) ctx.container.modal.addTextDisplayComponents(text)
        else if (ctx.container.isInside(ComponentType.Section)) ctx.component.section?.addTextDisplayComponents(text)
        else if (item) item.addTextDisplayComponents(text)
        else if (comp instanceof ContainerBuilder && ctx.container.isInside(ComponentType.Container))
            comp.addTextDisplayComponents(text)
        else ctx.container.components.push(text)

        return this.success()
    },
})