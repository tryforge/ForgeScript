/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$guildHasTemplate",
    version: "1.5.0",
    description: "Returns whether this guild has a template",
    aliases: ["$hasGuildTemplate"],
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "guild ID",
            description: "The guild to check for template",
            rest: false,
            required: true,
            type: ArgType.Guild
        },
    ],
    output: ArgType.Boolean,
    async execute(ctx, [guild]) {
        return this.success(!!(await (guild ?? ctx.guild)?.fetchTemplates().catch(ctx.noop))?.size)
    },
})