/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$break",
    version: "1.0.3",
    description: "Breaks the current loop",
    unwrap: false,
    execute() {
        return this.break()
    },
})
