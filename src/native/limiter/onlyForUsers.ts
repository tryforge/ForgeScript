/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, IExtendedCompiledFunctionField, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$onlyForUsers",
    version: "1.1.0",
    description: "Stops execution if the current user is not one of the given users",
    brackets: true,
    unwrap: false,
    args: [
        {
            name: "code",
            description: "The code to execute and send its result if the user is not whitelisted",
            rest: false,
            required: true,
            type: ArgType.String
        },
        {
            name: "users",
            description: "The users to check for",
            rest: true,
            required: true,
            type: ArgType.User
        }
    ],
    async execute(ctx) {
        const code = this.data.fields![0] as IExtendedCompiledFunctionField
        let ok = false

        if (ctx.user) {
            const { args, return: rt } = await this["resolveMultipleArgs"](ctx, 1)
            if (!this["isValidReturnType"](rt)) return rt
            ok = args[0].some(x => x.id === ctx.user!.id) ?? false
        }

        if (!ok)
            return this["fail"](ctx, code)

        return this.success()
    },
})