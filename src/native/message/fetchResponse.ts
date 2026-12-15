/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { AttachmentBuilder, EmbedBuilder } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"
import { buildComponent } from "../../functions/components"

export default new NativeFunction({
    name: "$fetchResponse",
    version: "1.4.0",
    description:
        "Fetches all data from the message and loads it to the next response, this includes: embeds, components, attachments, stickers",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "channel ID",
            description: "The channel to pull message from",
            rest: false,
            required: true,
            type: ArgType.TextChannel,
        },
        {
            name: "message ID",
            description: "The message to fetch its data",
            rest: false,
            required: true,
            pointer: 0,
            type: ArgType.Message,
        },
    ],
    execute(ctx, [, msg]) {
        msg ??= ctx.message
        if (msg) {
            ctx.container.embeds.push(...msg.embeds.map((x) => EmbedBuilder.from(x)))
            ctx.container.components.push(...msg.components.map((x) => buildComponent(x, ctx)))
            ctx.container.files.push(...msg.attachments.map((x) => new AttachmentBuilder(x.url, { name: x.name })))
            ctx.container.stickers.push(...msg.stickers.map((x) => x.id))
        }
        return this.success()
    },
})