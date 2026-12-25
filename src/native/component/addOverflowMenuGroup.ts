/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { OverflowMenuGroupBuilder } from "discord.js"
import { ArgType, type IExtendedCompiledFunctionField, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$addOverflowMenuGroup",
    version: "2.9.0",
    description: "Adds a new group to the current overflow menu",
    unwrap: false,
    brackets: true,
    args: [
        {
            name: "label",
            description: "The label of this group",
            rest: false,
            type: ArgType.String,
        },
        {
            name: "items",
            description: "The menu action items to add",
            rest: true,
            required: true,
            type: ArgType.String,
        },
    ],
    async execute(ctx) {
        const { overflow } = ctx.component
        if (!overflow || overflow.group) return this.success()

        const { args, return: rt } = await this.resolveMultipleArgs(ctx, 0)
        if (!this.isValidReturnType(rt)) return rt
        const [label] = args

        const group = new OverflowMenuGroupBuilder()
        if (label) group.setLabel(label)

        overflow.group = group

        const code = this.data.fields[1] as IExtendedCompiledFunctionField
        const resolved = await this.resolveCode(ctx, code)

        delete overflow.group
        if (!this.isValidReturnType(resolved)) return resolved

        overflow.parent.addGroups(group)
        return this.success()
    },
})