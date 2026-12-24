/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$setMessageSearchLinkHostnames",
    version: "2.9.0",
    description: "Sets the link hostnames filter for current guild message search",
    aliases: ["$setMessageSearchLinkHostname"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "hostnames",
            description: "The hostnames to filter by",
            required: true,
            rest: true,
            type: ArgType.String,
        },
    ],
    execute(ctx, [names]) {
        ctx.messageSearch = {
            ...ctx.messageSearch,
            linkHostnames: names
        }
        return this.success()
    },
})
