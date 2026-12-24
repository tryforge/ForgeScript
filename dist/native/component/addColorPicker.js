"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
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
            type: structures_1.ArgType.String,
        },
        {
            name: "default color",
            description: "The default selected color",
            rest: false,
            type: structures_1.ArgType.Color,
        },
        {
            name: "required",
            description: "Whether this field is required",
            rest: false,
            type: structures_1.ArgType.Boolean,
        },
    ],
    execute(ctx, [id, color, required]) {
        const field = new discord_js_1.ColorPickerBuilder()
            .setCustomId(id)
            .setRequired(required || false);
        if (color)
            field.setDefaultColor(color);
        ctx.component.label?.setColorPickerComponent(field);
        return this.success();
    },
});
//# sourceMappingURL=addColorPicker.js.map