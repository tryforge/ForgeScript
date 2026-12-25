/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { MenuActionItemBuilder, MenuActionItemStyle, parseEmoji } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$addOverflowMenuItem",
    version: "2.9.0",
    description: "Adds a new action item to the current overflow menu group",
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "custom ID",
            description: "The custom id or URL for this component",
            rest: false,
            type: ArgType.String,
            required: true,
        },
        {
            name: "label",
            description: "The action item label",
            rest: false,
            type: ArgType.String,
            required: true,
        },
        {
            name: "style",
            description: "The style for this action item",
            rest: false,
            type: ArgType.Enum,
            enum: MenuActionItemStyle,
            default: MenuActionItemStyle.Default
        },
        {
            name: "description",
            description: "The description for this action item",
            rest: false,
            type: ArgType.String,
        },
        {
            name: "emoji",
            description: "The emoji for this action item",
            rest: false,
            type: ArgType.String,
        },
        {
            name: "disabled",
            description: "Whether to disable the action item",
            rest: false,
            type: ArgType.Boolean,
            default: false
        },
    ],
    execute(ctx, [id, label, style, desc, emoji, disabled]) {
        const item = new MenuActionItemBuilder()
            .setLabel(label)
            .setDisabled(Boolean(disabled))

        if (style) item.setStyle(style)
        if (desc) item.setDescription(desc)
        if (emoji) {
            const parsed = parseEmoji(emoji)
            if (parsed) item.setEmoji(parsed)
        }

        if (style === MenuActionItemStyle.Link) item.setURL(id)
        else item.setCustomId(id)

        ctx.component.overflow?.group?.addComponents(item)

        return this.success()
    },
})