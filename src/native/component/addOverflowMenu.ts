/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ComponentType, OverflowMenuBuilder } from "discord.js"
import { ArgType, type IExtendedCompiledFunctionField, NativeFunction } from "../../structures"
import { isInsideExclusiveComponent } from "../../functions/components"

export default new NativeFunction({
    name: "$addOverflowMenu",
    version: "2.9.0",
    description: "Adds a new overflow menu component",
    unwrap: false,
    brackets: true,
    args: [
        {
            name: "groups",
            description: "The overflow menu groups to add",
            rest: false,
            required: true,
            type: ArgType.String,
        },
    ],
    async execute(ctx) {
        if (isInsideExclusiveComponent(ctx)) return this.success()
        ctx.container.isComponentsV2 = true

        const parent = new OverflowMenuBuilder()
        ctx.component.overflow = { parent }

        const code = this.data.fields[0] as IExtendedCompiledFunctionField
        const resolved = await this.resolveCode(ctx, code)

        delete ctx.component.overflow
        if (!this.isValidReturnType(resolved)) return resolved

        if (ctx.container.isInside(ComponentType.Section)) ctx.component.section?.setOverflowMenuAccessory(parent)
        else ctx.container.actionRow?.addComponents(parent)

        return this.success()
    },
})