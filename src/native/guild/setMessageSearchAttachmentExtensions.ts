/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$setMessageSearchAttachmentExtensions",
    version: "2.9.0",
    description: "Sets the attachment extensions filter for current guild message search",
    aliases: ["$setMessageSearchAttachmentExtension"],
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "extensions",
            description: "The extensions to filter by",
            required: true,
            rest: true,
            type: ArgType.String,
        },
    ],
    execute(ctx, [exts]) {
        ctx.messageSearch = {
            ...ctx.messageSearch,
            attachmentExtensions: exts
        }
        return this.success()
    },
})
