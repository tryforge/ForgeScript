/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$isBoolean",
    version: "1.0.6",
    description: "Checks whether given value is bool like",
    aliases: ["$isBool"],
    brackets: true,
    unwrap: true,
    output: ArgType.Boolean,
    args: [
        {
            name: "value",
            description: "The value to check if it's a valid boolean",
            rest: false,
            required: true,
            type: ArgType.String,
        },
    ],
    execute(ctx, [v]) {
        return this.success(v === "true" || v === "false")
    },
})