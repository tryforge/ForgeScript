/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import {
    ArgType,
    IExtendedCompiledFunctionConditionField,
    IExtendedCompiledFunctionField,
    NativeFunction,
} from "../../structures"

export default new NativeFunction({
    name: "$onlyIf",
    version: "1.0.0",
    description: "Stops execution if the condition is not matched",
    unwrap: false,
    brackets: true,
    args: [
        {
            name: "condition",
            condition: true,
            description: "The condition to use",
            rest: false,
            type: ArgType.String,
            required: true,
        },
        {
            name: "code",
            description: "The code to execute and send its result if the condition is not matched",
            rest: false,
            type: ArgType.String,
        },
    ],
    async execute(ctx) {
        const [condition, code] = this.data.fields! as [
            IExtendedCompiledFunctionConditionField,
            IExtendedCompiledFunctionField,
        ]
        const res = await this["resolveCondition"](ctx, condition)
        if (!this["isValidReturnType"](res) || res.value) return res.success ? this.success() : res

        if (code) {
            const resolved = await this["resolveCode"](ctx, code)
            if (!this["isValidReturnType"](resolved)) return resolved
            ctx.container.content = resolved.value as string
            await ctx.container.send(ctx.obj)
        }

        return this.stop()
    },
})
