/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { networkInterfaces } from "os"
import { ArgType, NativeFunction } from "../../structures"
import array from "../../functions/array"

export default new NativeFunction({
    name: "$networkCardIPs",
    version: "1.2.0",
    description: "Returns your network's card ips",
    unwrap: true,
    output: array<ArgType.String>(),
    brackets: false,
    args: [
        {
            name: "separator",
            description: "The separator to use",
            rest: false,
            required: true,
            type: ArgType.String,
            default: ", "
        }
    ],
    execute(ctx, [sep]) {
        return this.success(
            Object.values(networkInterfaces())
                .map((n) => n?.map((x) => x.address).filter(Boolean).join(sep ?? ", "))
                .join(sep ?? ", ")
        )
    }
})