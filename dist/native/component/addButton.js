"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const structures_1 = require("../../structures");
const enum_1 = require("../../functions/enum");
const components_1 = require("../../functions/components");
exports.default = new structures_1.NativeFunction({
    name: "$addButton",
    version: "1.0.0",
    description: "Adds a button component to the newest row",
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "custom ID",
            description: "The custom id or URL for this component",
            rest: false,
            type: structures_1.ArgType.String,
            required: true,
        },
        {
            name: "label",
            description: "The button label",
            rest: false,
            type: structures_1.ArgType.String,
            required: true,
        },
        {
            name: "style",
            description: "The style for this button",
            enum: discord_js_1.ButtonStyle,
            type: structures_1.ArgType.Enum,
            required: true,
            rest: false,
        },
        {
            name: "emoji",
            rest: false,
            type: structures_1.ArgType.String,
            description: "The emoji for this button",
        },
        {
            name: "disabled",
            rest: false,
            type: structures_1.ArgType.Boolean,
            description: "Whether to disable the button",
        },
    ],
    execute(ctx, [id, label, style, emoji, disabled]) {
        if ((0, components_1.isInsideExclusiveComponent)(ctx))
            return this.success();
        style = (0, enum_1.resolveNumericEnum)(discord_js_1.ButtonStyle, style);
        const btn = new discord_js_1.ButtonBuilder()
            .setDisabled(disabled || false)
            .setStyle(style);
        if (style === discord_js_1.ButtonStyle.Link)
            btn.setURL(id);
        else if (style === discord_js_1.ButtonStyle.Premium)
            btn.setSKUId(id);
        else
            btn.setCustomId(id);
        if (style !== discord_js_1.ButtonStyle.Premium) {
            btn.setLabel(label);
            if (emoji)
                btn.setEmoji(emoji);
        }
        if (ctx.container.isInside(discord_js_1.ComponentType.Section))
            ctx.component.section?.setButtonAccessory(btn);
        else
            ctx.container.actionRow?.addComponents(btn);
        return this.success();
    },
});
//# sourceMappingURL=addButton.js.map