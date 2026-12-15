/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ButtonBuilder, ButtonStyle, createComponentBuilder } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$addButtonTo",
    version: "1.5.0",
    description: "Adds a button component to the newest row in a message, returns bool",
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "channel ID",
            description: "The channel id to pull message from",
            rest: false,
            required: true,
            type: ArgType.TextChannel
        },
        {
            name: "message ID",
            description: "The message to add button to",
            rest: false,
            required: true,
            type: ArgType.Message,
            pointer: 0
        },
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
    output: ArgType.Boolean,
    async execute(ctx, [, m, id, label, style, emoji, disabled]) {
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

        const components = m.components.map((x) => createComponentBuilder(x.toJSON()))
        const comp = components.at(-1)
        if (comp && "addComponents" in comp) comp.addComponents(btn)

        return this.success(
            !!(await m.edit({ components: components.map((x) => x.toJSON()) }).catch(ctx.noop))
        )
    },
})
