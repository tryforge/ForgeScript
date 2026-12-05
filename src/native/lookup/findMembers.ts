/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import array from "../../functions/array"
import { MemberProperties, MemberProperty } from "../../properties/member"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$findMembers",
    version: "1.4.0",
    description: "Finds member of a guild using a query",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to find members on",
            type: ArgType.Guild,
            rest: false,
            required: true,
        },
        {
            name: "query",
            description: "The id, mention or member name to find",
            rest: false,
            type: ArgType.String,
            required: true,
        },
        {
            name: "limit",
            description: "The limit of results",
            rest: false,
            type: ArgType.Number,
            default: 10
        },
        {
            name: "property",
            description: "The property to return",
            rest: false,
            type: ArgType.Enum,
            enum: MemberProperty,
            default: MemberProperty.id
        },
        {
            name: "separator",
            description: "The separator to use for every result",
            rest: false,
            type: ArgType.String,
            default: ", "
        },
    ],
    output: array<ArgType.Unknown>(),
    async execute(ctx, [guild, query, limit, en, sep]) {
        limit ||= 10
        en ||= MemberProperty.id

        const search = await guild.members.search({ limit, query }).catch(ctx.noop)
        return this.success(search?.map((x) => MemberProperties[en](x)).join(sep ?? ", "))
    },
})
