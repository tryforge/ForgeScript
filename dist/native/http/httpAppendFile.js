"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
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
            type: structures_1.ArgType.String
        },
        {
            name: "url / path",
            description: "The path or url to use",
            type: structures_1.ArgType.File,
            rest: false,
            required: true,
        }
    ],
    execute(ctx, [key, file]) {
        const buffer = file.attachment;
        ctx.http.form?.append(key, new Blob([new Uint8Array(buffer)]), file.name);
        return this.success();
    },
});
//# sourceMappingURL=httpAppendFile.js.map