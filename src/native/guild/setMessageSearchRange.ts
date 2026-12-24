/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$setMessageSearchRange",
    version: "2.9.0",
    description: "Sets the message range filter for current guild message search",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "min ID",
            description: "The min message ID to filter by",
            rest: false,
            type: ArgType.String,
        },
        {
            name: "max ID",
            description: "The max message ID to filter by",
            rest: false,
            type: ArgType.String,
        },
    ],
    execute(ctx, [minId, maxId]) {
        ctx.messageSearch = {
            ...ctx.messageSearch,
            ...(minId && { minId }),
            ...(maxId && { maxId })
        }
        return this.success()
    },
})
