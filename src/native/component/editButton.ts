/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ActionRowBuilder, ButtonBuilder, ButtonStyle, ContainerBuilder } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$editButton",
    version: "1.0.7",
    description: "Edits a button component",
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "custom ID",
            description: "The custom id to find the component",
            rest: false,
            required: true,
            type: ArgType.String,
        },
        {
            name: "new custom ID",
            description: "The new custom id for this component",
            rest: false,
            required: true,
            type: ArgType.String,
        },
        {
            name: "label",
            description: "The new button label",
            rest: false,
            type: ArgType.String,
        },
        {
            name: "style",
            description: "The new style for this button",
            rest: false,
            type: ArgType.Enum,
            enum: ButtonStyle,
        },
        {
            name: "emoji",
            description: "The new emoji for this button",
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
    execute(ctx, [oldId, id, label, style, emoji, disabled]) {
        const rowIndex = ctx.container.components.findIndex((x) =>
            (x instanceof ActionRowBuilder || x instanceof ContainerBuilder)
                ? x.components.some((x) => "custom_id" in x.data && x.data.custom_id === oldId)
                : false
        )
        if (rowIndex === -1) return this.success()

        // @ts-ignore
        const btn = ctx.container.components[rowIndex].components.find(
            // @ts-ignore
            (x) => "custom_id" in x.data && x.data.custom_id === oldId
        ) as ButtonBuilder

        if (!btn) return this.success()
        style ||= btn.data.style!

        if (label) btn.setLabel(label)
        if (style) btn.setStyle(style)
        if (emoji) btn.setEmoji(emoji)
        if (typeof disabled === "boolean") btn.setDisabled(disabled)

        if (style === ButtonStyle.Link) btn.setURL(id)
        else if (style === ButtonStyle.Premium) btn.setSKUId(id)
        else btn.setCustomId(id)

        return this.success()
    },
})