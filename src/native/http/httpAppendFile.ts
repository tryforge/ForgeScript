/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$httpAppendFile",
    version: "1.4.0",
    description: "Appends a file to form data",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "key",
            description: "The key name to add this value to",
            rest: false,
            required: true,
            type: ArgType.String
        },
        {
            name: "url / path",
            description: "The path or url to use",
            type: ArgType.File,
            rest: false,
            required: true,
        }
    ],
    execute(ctx, [key, file]) {
        const buffer = file.attachment as Buffer
        ctx.http.form?.append(key, new Blob([new Uint8Array(buffer)]), file.name!)
        return this.success()
    },
})