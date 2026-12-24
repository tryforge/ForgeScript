/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$setMessageSearchAuthors",
    version: "2.9.0",
    description: "Sets the authors filter for current guild message search",
    aliases: ["$setMessageSearchAuthor"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "users",
            description: "The users to filter by",
            required: true,
            rest: true,
            type: ArgType.User,
        },
    ],
    execute(ctx, [users]) {
        ctx.messageSearch = {
            ...ctx.messageSearch,
            authorIds: users
        }
        return this.success()
    },
})
