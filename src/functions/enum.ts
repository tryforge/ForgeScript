/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { EnumLike } from "../structures"

export function enumToArray(en: EnumLike) {
    return Object.keys(en).filter((x) => isNaN(Number(x)))
}

export function resolveNumericEnum(en: EnumLike, value: string | number) {
    return typeof value === "string" ? en[value as keyof typeof en] : value
}