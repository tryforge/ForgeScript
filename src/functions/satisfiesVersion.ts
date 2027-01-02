/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import { satisfies } from "semver"

export default function (version: string, range: string) {
    return satisfies(version.split("-")[0], range)
}