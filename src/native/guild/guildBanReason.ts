/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$guildBanReason",
    version: "1.4.0",
    description: "Returns the ban reason of a user",
    aliases: [
        "$banReason",
        "$serverBanReason",
        "$getBanReason",
        "$getGuildBanReason",
        "$getServerBanReason"
    ],
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "guild ID",
            description: "The guild to pull ban from",
            rest: false,
            required: true,
            type: ArgType.Guild
        },
        {
            name: "user ID",
            description: "The user to pull ban reason",
            rest: false,
            required: true,
            type: ArgType.User
        }
    ],
    output: ArgType.String,
    async execute(ctx, [guild, user]) {
        if (!this.hasFields)
            return this.success(ctx.runtime.states?.ban?.new?.reason)

        const ban = await guild!.bans.fetch(user!).catch(ctx.noop)
        return this.success(ban ? ban.reason : null)
    },
})