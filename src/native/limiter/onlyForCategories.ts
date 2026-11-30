/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { BaseChannel, CategoryChannel, ChannelType } from "discord.js"
import { ArgType, IExtendedCompiledFunctionField, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$onlyForCategories",
    version: "1.5.0",
    description: "Stops execution if the current channel is not in any of the given categories",
    brackets: true,
    unwrap: false,
    args: [
        {
            name: "code",
            description: "The code to execute and send its result if the category is not whitelisted",
            rest: false,
            required: true,
            type: ArgType.String
        },
        {
            name: "categories",
            pointer: 0,
            description: "The category channels to check for",
            rest: true,
            required: true,
            type: ArgType.Channel,
            check: (i: BaseChannel) => i.type === ChannelType.GuildCategory
        }
    ],
    async execute(ctx) {
        const code = this.data.fields![0] as IExtendedCompiledFunctionField
        let ok = false

        if (ctx.guild) {
            const { args, return: rt } = await this["resolveMultipleArgs"](ctx, 1)
            if (!this["isValidReturnType"](rt)) return rt
            ok = args[0].some(x => x.id === (ctx.channel as CategoryChannel || null).parentId) ?? false
        }

        if (!ok)
            return this["fail"](ctx, code)

        return this.success()
    },
})