/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { int2hex } from "../../functions/hex"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$intToHex",
    version: "1.2.0",
    description: "Turns integer into a hex",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "int",
            description: "The integer to convert",
            rest: false,
            required: true,
            type: ArgType.Number
        }
    ],
    output: ArgType.Color,
    execute(ctx, [hex]) {
        return this.success(int2hex(hex))
    },
})