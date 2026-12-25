/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ComponentType, ContainerBuilder, SectionBuilder } from "discord.js"
import { ArgType, type IExtendedCompiledFunctionField, NativeFunction } from "../../structures"
import { addActionRow, isInsideExclusiveComponent } from "../../functions/components"

export default new NativeFunction({
    name: "$addSection",
    version: "2.4.0",
    description: "Adds a new section component",
    unwrap: false,
    brackets: true,
    args: [
        {
            name: "components",
            description: "The components and accessory to add",
            rest: false,
            required: true,
            type: ArgType.String,
        },
    ],
    async execute(ctx) {
        if (isInsideExclusiveComponent(ctx)) return this.success()

        addActionRow(ctx)
        const comp = ctx.container.components.at(-1)
        const item = ctx.component.collapsible?.item
        const section = new SectionBuilder()

        ctx.component.section = section
        ctx.container.inside.push(ComponentType.Section)

        const code = this.data.fields[0] as IExtendedCompiledFunctionField
        const resolved = await this.resolveCode(ctx, code)

        delete ctx.component.section
        ctx.container.inside.pop()
        if (!this.isValidReturnType(resolved)) return resolved

        if (item) item.addSectionComponents(section)
        else if (comp instanceof ContainerBuilder && ctx.container.isInside(ComponentType.Container))
            comp.addSectionComponents(section)
        else ctx.container.components.push(section)

        return this.success()
    },
})