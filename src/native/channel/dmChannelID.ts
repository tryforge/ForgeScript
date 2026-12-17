/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$dmChannelID",
    version: "1.0.0",
    description: "Returns the DM channel id of a user",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "user ID",
            description: "The user to get the dm channel",
            rest: false,
            required: true,
            type: ArgType.User,
        },
    ],
    output: ArgType.Channel,
    async execute(ctx, [user]) {
        const dm = await (user ?? ctx.user)?.createDM().catch(ctx.noop)
        return this.success(dm ? dm.id : null)
    },
})
