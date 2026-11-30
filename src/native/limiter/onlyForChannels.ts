/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, IExtendedCompiledFunctionField, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$onlyForChannels",
    version: "1.5.0",
    description: "Stops execution if the current channel is not one of the given channels",
    brackets: true,
    unwrap: false,
    args: [
        {
            name: "code",
            description: "The code to execute and send its result if the channel is not whitelisted",
            rest: false,
            required: true,
            type: ArgType.String
        },
        {
            name: "channels",
            pointer: 0,
            description: "The channels to check for",
            rest: true,
            required: true,
            type: ArgType.Channel
        }
    ],
    async execute(ctx) {
        const code = this.data.fields![0] as IExtendedCompiledFunctionField
        let ok = false

        if (ctx.guild) {
            const { args, return: rt } = await this["resolveMultipleArgs"](ctx, 1)
            if (!this["isValidReturnType"](rt)) return rt
            ok = args[0].some(x => x.id === ctx.channel!.id) ?? false
        }

        if (!ok)
            return this["fail"](ctx, code)

        return this.success()
    },
})