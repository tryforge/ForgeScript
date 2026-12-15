/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ButtonBuilder, ButtonStyle, ComponentType } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$addButton",
    version: "1.0.0",
    description: "Adds a button component to the newest row",
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "custom ID",
            description: "The custom id for this component",
            rest: false,
            required: true,
            type: ArgType.String,
        },
        {
            name: "label",
            description: "The button label",
            rest: false,
            required: true,
            type: ArgType.String,
        },
        {
            name: "style",
            description: "The style for this button",
            rest: false,
            required: true,
            type: ArgType.Enum,
            enum: ButtonStyle,
        },
        {
            name: "emoji",
            description: "The emoji for this button",
            rest: false,
            type: ArgType.String,
        },
        {
            name: "disabled",
            description: "Whether to disable the button",
            rest: false,
            type: ArgType.Boolean,
        },
    ],
    execute(ctx, [id, label, style, emoji, disabled]) {
        const btn = new ButtonBuilder()
            .setDisabled(disabled || false)
            .setStyle(style)

        if (style === ButtonStyle.Link) btn.setURL(id)
        else if (style === ButtonStyle.Premium) btn.setSKUId(id)
        else btn.setCustomId(id)

        if (style !== ButtonStyle.Premium) {
            btn.setLabel(label)
            if (emoji) btn.setEmoji(emoji)
        }

        if (ctx.container.isInside(ComponentType.Section)) ctx.component.section?.setButtonAccessory(btn)
        else ctx.container.actionRow?.addComponents(btn)

        return this.success()
    },
})