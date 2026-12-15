/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$autocomplete",
    version: "1.0.6",
    description: "Forces an autocomplete response",
    unwrap: false,
    async execute(ctx) {
        await ctx.container.send(ctx.obj)
        return this.success()
    },
})
