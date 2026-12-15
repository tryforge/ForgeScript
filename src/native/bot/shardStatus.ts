/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { Status } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"
import array from "../../functions/array"

export default new NativeFunction({
    name: "$shardStatus",
    version: "2.1.0",
    description: "Returns the shard status of the client",
    aliases: [
        "$botShardStatus",
        "$clientShardStatus"
    ],
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "separator",
            description: "The separator to use for every status",
            rest: false,
            type: ArgType.String,
            default: ", "
        },
    ],
    output: array(Status),
    execute(ctx, [sep]) {
        return this.success(ctx.client.ws.shards.map((x) => Status[x.status]).join(sep ?? ", "))
    },
})