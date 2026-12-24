/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ColorPickerBuilder } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$addColorPicker",
    version: "2.9.0",
    description: "Adds a new color picker component to the newest modal label",
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "custom ID",
            description: "The custom id for this field",
            rest: false,
            required: true,
            type: ArgType.String,
        },
        {
            name: "default color",
            description: "The default selected color",
            rest: false,
            type: ArgType.Color,
        },
        {
            name: "required",
            description: "Whether this field is required",
            rest: false,
            type: ArgType.Boolean,
        },
    ],
    execute(ctx, [id, color, required]) {
        const field = new ColorPickerBuilder()
            .setCustomId(id)
            .setRequired(required || false)

        if (color) field.setDefaultColor(color)
        ctx.component.label?.setColorPickerComponent(field)

        return this.success()
    },
})