/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ActivityType } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export enum CustomStatusType {
    state = "state",
    emoji = "emoji"
}

export default new NativeFunction({
    name: "$memberCustomStatus",
    version: "1.5.0",
    description: "Returns the custom status of a member",
    aliases: [
        "$customStatus",
        "$userCustomStatus"
    ],
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to pull the user from",
            required: true,
            rest: false,
            type: ArgType.Guild,
        },
        {
            name: "user ID",
            description: "The user to return its custom status",
            required: true,
            rest: false,
            type: ArgType.Member,
            pointer: 0,
        },
        {
            name: "type",
            description: "The type of the custom status to fetch",
            rest: false,
            type: ArgType.Enum,
            enum: CustomStatusType
        },
    ],
    output: ArgType.String,
    execute(ctx, [, member, type]) {
        const status = (member ?? ctx.member)?.presence?.activities?.find((x) => x.type === ActivityType.Custom)
        return this.success(type ? status?.[type]?.toString() : status?.state)
    }
})