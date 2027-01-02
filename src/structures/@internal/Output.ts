/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import type { ReturnType } from "./Return"

export class Output<R extends [...ReturnType[]]> {
    public constructor(
        public readonly types: R
    ) { }
}