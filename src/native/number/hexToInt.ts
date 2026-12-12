/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { hex2int } from "../../functions/hex"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$hexToInt",
    version: "1.2.0",
    description: "Turns hex string into a number",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "hex",
            description: "The hex to convert",
            rest: false,
            required: true,
            type: ArgType.String
        }
    ],
    output: ArgType.Color,
    execute(ctx, [hex]) {
        return this.success(hex2int(hex))
    },
})