/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import array from "../../functions/array"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$pollAnswerVoterIDs",
    version: "1.5.0",
    description: "Can only be used in poll events, returns the vote user ids of this poll answer",
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "separator",
            description: "The separator to use for every id",
            rest: false,
            type: ArgType.String,
            default: ", "
        }
    ],
    output: array<ArgType.User>(),
    execute(ctx, [sep]) {
        return this.success(ctx.states?.poll?.new?.fetchVoters().then((x) => x.map(x => x.id).join(sep ?? ", ")))
    },
})