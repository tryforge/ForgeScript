/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ComponentType, ContainerBuilder, SeparatorBuilder, SeparatorSpacingSize } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"
import { addActionRow, isInsideExclusiveComponent } from "../../functions/components"

export default new NativeFunction({
    name: "$addSeparator",
    version: "2.4.0",
    description: "Adds a new separator component",
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "spacing",
            description: "The spacing of this separator",
            rest: false,
            required: true,
            type: ArgType.Enum,
            enum: SeparatorSpacingSize
        },
        {
            name: "divider",
            description: "Whether to show a divider line",
            rest: false,
            type: ArgType.Boolean,
        },
    ],
    execute(ctx, [spacing, divider]) {
        if (isInsideExclusiveComponent(ctx)) return this.success()

        addActionRow(ctx)
        const comp = ctx.container.components.at(-1)
        const item = ctx.component.collapsible?.item
        const sep = new SeparatorBuilder()

        if (spacing) sep.setSpacing(spacing)
        if (divider === false) sep.setDivider(false)

        if (item) item.addSeparatorComponents(sep)
        else if (comp instanceof ContainerBuilder && ctx.container.isInside(ComponentType.Container))
            comp.addSeparatorComponents(sep)
        else ctx.container.components.push(sep)

        return this.success()
    },
})