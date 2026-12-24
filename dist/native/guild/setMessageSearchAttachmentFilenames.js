"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$setMessageSearchAttachmentFilenames",
    version: "2.9.0",
    description: "Sets the attachment filenames filter for current guild message search",
    aliases: ["$setMessageSearchAttachmentFilename"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "filenames",
            description: "The filenames to filter by",
            required: true,
            rest: true,
            type: structures_1.ArgType.String,
        },
    ],
    execute(ctx, [names]) {
        ctx.messageSearch = {
            ...ctx.messageSearch,
            attachmentFilenames: names
        };
        return this.success();
    },
});
//# sourceMappingURL=setMessageSearchAttachmentFilenames.js.map