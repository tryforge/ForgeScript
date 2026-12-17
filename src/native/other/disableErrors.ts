/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$disableErrors",
    version: "2.9.0",
    description: "Disables possible outcoming errors that are sent to channel",
    unwrap: false,
    execute(ctx) {
        ctx.runtime.redirectErrorsToConsole = true
        return this.success()
    },
})
