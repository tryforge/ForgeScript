"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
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
            type: structures_1.ArgType.String,
            required: true,
        },
        {
            name: "label",
            description: "The action item label",
            rest: false,
            type: structures_1.ArgType.String,
            required: true,
        },
        {
            name: "style",
            description: "The style for this action item",
            rest: false,
            type: structures_1.ArgType.Enum,
            enum: discord_js_1.MenuActionItemStyle,
            default: discord_js_1.MenuActionItemStyle.Default
        },
        {
            name: "description",
            description: "The description for this action item",
            rest: false,
            type: structures_1.ArgType.String,
        },
        {
            name: "emoji",
            description: "The emoji for this action item",
            rest: false,
            type: structures_1.ArgType.String,
        },
        {
            name: "disabled",
            description: "Whether to disable the action item",
            rest: false,
            type: structures_1.ArgType.Boolean,
            default: false
        },
    ],
    execute(ctx, [id, label, style, desc, emoji, disabled]) {
        const item = new discord_js_1.MenuActionItemBuilder()
            .setLabel(label)
            .setDisabled(Boolean(disabled));
        if (style)
            item.setStyle(style);
        if (desc)
            item.setDescription(desc);
        if (emoji) {
            const parsed = (0, discord_js_1.parseEmoji)(emoji);
            if (parsed)
                item.setEmoji(parsed);
        }
        if (style === discord_js_1.MenuActionItemStyle.Link)
            item.setURL(id);
        else
            item.setCustomId(id);
        ctx.component.overflow?.group?.addComponents(item);
        return this.success();
    },
});
//# sourceMappingURL=addOverflowMenuItem.js.map