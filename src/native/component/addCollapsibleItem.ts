/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { CollapsibleItemBuilder } from "discord.js"
import { ArgType, type IExtendedCompiledFunctionField, NativeFunction } from "../../structures"
import { addActionRow } from "../../functions/components"

export default new NativeFunction({
    name: "$addCollapsibleItem",
    version: "2.9.0",
    description: "Adds a new collapsible item",
    unwrap: false,
    brackets: true,
    args: [
        {
            name: "label",
            description: "The label of this collapsible item",
            rest: false,
            required: true,
            type: ArgType.String,
        },
        {
            name: "description",
            description: "The description of this collapsible item",
            rest: false,
            type: ArgType.String,
        },
        {
            name: "components",
            description: "The components to add",
            rest: false,
            required: true,
            type: ArgType.String,
        },
        {
            name: "expanded",
            description: "Whether this collapsible item is expanded by default",
            rest: false,
            type: ArgType.Boolean,
        },
    ],
    async execute(ctx) {
        const collapsible = ctx.component.collapsible
        if (!collapsible || collapsible.item) return this.success()

        const { args, return: rt } = await this["resolveMultipleArgs"](ctx, 0, 1, 3)
        if (!this["isValidReturnType"](rt)) return rt
        const [label, desc, expand] = args

        const item = new CollapsibleItemBuilder()
            .setLabel(label)
            .setExpanded(Boolean(expand))

        if (desc) item.setDescription(desc)
        collapsible.item = item

        const code = this.data.fields[2] as IExtendedCompiledFunctionField
        const resolved = await this["resolveCode"](ctx, code)
        if (!this["isValidReturnType"](resolved)) return resolved

        addActionRow(ctx)
        delete collapsible.item

        collapsible.parent.addItems(item)
        return this.success()
    },
})