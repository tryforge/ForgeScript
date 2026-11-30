/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, IExtendedCompiledFunctionField, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$onlyForRoles",
    version: "1.1.0",
    description: "Stops execution if the current member has none of the given roles",
    brackets: true,
    unwrap: false,
    args: [
        {
            name: "code",
            description: "The code to execute and send its result if the member has none of the given roles",
            rest: false,
            required: true,
            type: ArgType.String
        },
        {
            name: "roles",
            pointer: 0,
            description: "The roles to check for",
            rest: true,
            required: true,
            type: ArgType.Role
        }
    ],
    async execute(ctx) {
        const code = this.data.fields![0] as IExtendedCompiledFunctionField
        let ok = false

        if (ctx.guild) {
            const { args, return: rt } = await this["resolveMultipleArgs"](ctx, 1)
            if (!this["isValidReturnType"](rt)) return rt
            ok = ctx.member?.roles.cache.hasAny(...args[0].map(x => x.id)) ?? false
        }

        if (!ok)
            return this["fail"](ctx, code)

        return this.success()
    },
})