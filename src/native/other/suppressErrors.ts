/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, IExtendedCompiledFunctionField, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$suppressErrors",
    version: "2.9.0",
    description: "Suppresses possible outcoming errors that are sent to the channel",
    aliases: ["$disableErrors"],
    brackets: false,
    unwrap: false,
    args: [
        {
            name: "code",
            description: "The code to execute if an error occurs",
            rest: false,
            required: true,
            type: ArgType.String,
        },
        {
            name: "variable",
            description: "The variable to load the error message to",
            rest: false,
            type: ArgType.String,
        },
    ],
    async execute(ctx) {
        const code = this.data.fields?.[0] as IExtendedCompiledFunctionField | undefined

        if (!code) {
            ctx.runtime.redirectErrorsToConsole = true
            ctx.runtime.errorCode = undefined
            return this.success()
        }

        const { args, return: rt } = await this["resolveMultipleArgs"](ctx, 1)
        if (!this["isValidReturnType"](rt)) return rt
        const [name] = args

        ctx.runtime.redirectErrorsToConsole = true
        ctx.runtime.errorCode = async (c, error) => {
            if (name) c.setEnvironmentKey(name, error)
            return this["resolveCode"](c, code)
        }

        return this.success()
    },
})