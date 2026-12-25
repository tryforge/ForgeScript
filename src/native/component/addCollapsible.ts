/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { CollapsibleBuilder, ComponentType, ContainerBuilder } from "discord.js"
import { ArgType, type IExtendedCompiledFunctionField, NativeFunction } from "../../structures"
import { addActionRow, isInsideExclusiveComponent } from "../../functions/components"

export default new NativeFunction({
    name: "$addCollapsible",
    version: "2.9.0",
    description: "Adds a new collapsible component",
    unwrap: false,
    brackets: true,
    args: [
        {
            name: "items",
            description: "The collapsible items to add",
            rest: false,
            required: true,
            type: ArgType.String,
        },
    ],
    async execute(ctx) {
        if (isInsideExclusiveComponent(ctx)) return this.success()

        addActionRow(ctx)
        const comp = ctx.container.components.at(-1)
        const parent = new CollapsibleBuilder()
        ctx.component.collapsible = { parent }

        const code = this.data.fields[0] as IExtendedCompiledFunctionField
        const resolved = await this.resolveCode(ctx, code)

        delete ctx.component.collapsible
        if (!this.isValidReturnType(resolved)) return resolved

        if (comp instanceof ContainerBuilder && ctx.container.isInside(ComponentType.Container))
            comp.addCollapsibleComponents(parent)
        else ctx.container.components.push(parent)

        return this.success()
    },
})