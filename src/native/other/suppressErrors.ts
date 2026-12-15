/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$suppressErrors",
    version: "2.9.0",
    description: "Prevents errors from being sent to the channel, outputs them to console instead",
    unwrap: false,
    execute(ctx) {
        ctx.runtime.redirectErrorsToConsole = true
        return this.success()
    },
})