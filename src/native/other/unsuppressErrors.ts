/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$unsuppressErrors",
    version: "2.9.0",
    description: "Enables possible outcoming errors that are sent to the channel",
    aliases: ["$enableErrors"],
    unwrap: false,
    execute(ctx) {
        ctx.runtime.redirectErrorsToConsole = false
        ctx.runtime.errorCode = undefined
        return this.success()
    },
})
