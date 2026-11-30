/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, IExtendedCompiledFunctionField, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$arrayReduce",
    version: "1.0.0",
    description: "Reduces an array of elements and returns the result",
    unwrap: false,
    output: ArgType.Number,
    args: [
        {
            name: "name",
            description: "The variable that holds the array",
            rest: false,
            required: true,
            type: ArgType.String,
        },
        {
            name: "variable",
            description: "The variable that holds the accumulated value, starts as the default value and is updated by every $return",
            rest: false,
            required: true,
            type: ArgType.String,
        },
        {
            name: "other variable",
            description: "The variable to load the current element to",
            rest: false,
            required: true,
            type: ArgType.String,
        },
        {
            name: "code",
            description: "The code to execute for every element, use $return to set the new accumulated value",
            rest: false,
            required: true,
            type: ArgType.String,
        },
        {
            name: "default value",
            description: "The starting accumulated value",
            rest: false,
            type: ArgType.Number,
        },
    ],
    experimental: true,
    brackets: true,
    async execute(ctx) {
        const code = this.data.fields![3] as IExtendedCompiledFunctionField

        const { args, return: rt } = await this["resolveMultipleArgs"](ctx, 0, 1, 2, 4)
        if (!this["isValidReturnType"](rt)) return rt
        const [name, variable, otherVariable, defaultValue] = args

        const arr = ctx.getEnvironmentKey(name)

        ctx.setEnvironmentKey(variable, defaultValue)

        if (Array.isArray(arr)) {
            for (let i = 0, len = arr.length; i < len; i++) {
                const el = arr[i]
                ctx.setEnvironmentKey(otherVariable, el)
                const rt = await this["resolveCode"](ctx, code)

                if (rt.return) {
                    ctx.setEnvironmentKey(variable, rt.value)
                } else if (!this["isValidReturnType"](rt)) return rt
            }
        }

        return this.success(ctx.getEnvironmentKey(variable))
    },
})
