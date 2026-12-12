/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { Return } from "../structures"

export default function (rt: Return) {
    return rt.value === "true" || rt.value === true
}