/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$guildVanityUses",
    version: "1.0.0",
    description: "Returns the vanity uses of a guild",
    aliases: ["$serverVanityUses"],
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "guild ID",
            description: "The guild to return its vanity uses",
            rest: false,
            type: ArgType.Guild,
            required: true,
        },
    ],
    output: ArgType.Number,
    async execute(ctx, [guild]) {
        guild ??= ctx.guild
        const vanity = await guild?.fetchVanityData().catch(ctx.noop)
        return this.success(vanity ? vanity.uses : null)
    },
})