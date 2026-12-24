/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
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
            type: ArgType.String,
        },
    ],
    execute(ctx, [names]) {
        ctx.messageSearch = {
            ...ctx.messageSearch,
            attachmentFilenames: names
        }
        return this.success()
    },
})
