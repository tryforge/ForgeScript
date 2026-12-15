"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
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
            type: structures_1.ArgType.String,
        },
        {
            name: "label",
            description: "The button label",
            rest: false,
            required: true,
            type: structures_1.ArgType.String,
        },
        {
            name: "style",
            description: "The style for this button",
            rest: false,
            required: true,
            type: structures_1.ArgType.Enum,
            enum: discord_js_1.ButtonStyle,
        },
        {
            name: "emoji",
            description: "The emoji for this button",
            rest: false,
            type: structures_1.ArgType.String,
        },
        {
            name: "disabled",
            description: "Whether to disable the button",
            rest: false,
            type: structures_1.ArgType.Boolean,
        },
    ],
    execute(ctx, [id, label, style, emoji, disabled]) {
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