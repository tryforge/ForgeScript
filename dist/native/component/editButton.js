"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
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
            type: structures_1.ArgType.String,
        },
        {
            name: "new custom ID",
            description: "The new custom id for this component",
            rest: false,
            required: true,
            type: structures_1.ArgType.String,
        },
        {
            name: "label",
            description: "The new button label",
            rest: false,
            type: structures_1.ArgType.String,
        },
        {
            name: "style",
            description: "The new style for this button",
            rest: false,
            type: structures_1.ArgType.Enum,
            enum: discord_js_1.ButtonStyle,
        },
        {
            name: "emoji",
            description: "The new emoji for this button",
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
    execute(ctx, [oldId, id, label, style, emoji, disabled]) {
        const rowIndex = ctx.container.components.findIndex((x) => (x instanceof discord_js_1.ActionRowBuilder || x instanceof discord_js_1.ContainerBuilder)
            ? x.components.some((x) => "custom_id" in x.data && x.data.custom_id === oldId)
            : false);
        if (rowIndex === -1)
            return this.success();
        // @ts-ignore
        const btn = ctx.container.components[rowIndex].components.find(
        // @ts-ignore
        (x) => "custom_id" in x.data && x.data.custom_id === oldId);
        if (!btn)
            return this.success();
        style ||= btn.data.style;
        if (label)
            btn.setLabel(label);
        if (style)
            btn.setStyle(style);
        if (emoji)
            btn.setEmoji(emoji);
        if (typeof disabled === "boolean")
            btn.setDisabled(disabled);
        if (style === discord_js_1.ButtonStyle.Link)
            btn.setURL(id);
        else if (style === discord_js_1.ButtonStyle.Premium)
            btn.setSKUId(id);
        else
            btn.setCustomId(id);
        return this.success();
    },
});
//# sourceMappingURL=editButton.js.map