"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const structures_1 = require("../../structures");
const components_1 = require("../../functions/components");
exports.default = new structures_1.NativeFunction({
    name: "$addCollapsibleItem",
    version: "2.9.0",
    description: "Adds a new collapsible item",
    unwrap: false,
    brackets: true,
    args: [
        {
            name: "label",
            description: "The label of this collapsible item",
            rest: false,
            required: true,
            type: structures_1.ArgType.String,
        },
        {
            name: "description",
            description: "The description of this collapsible item",
            rest: false,
            type: structures_1.ArgType.String,
        },
        {
            name: "components",
            description: "The components to add",
            rest: false,
            required: true,
            type: structures_1.ArgType.String,
        },
        {
            name: "expanded",
            description: "Whether this collapsible item is expanded by default",
            rest: false,
            type: structures_1.ArgType.Boolean,
        },
    ],
    async execute(ctx) {
        const collapsible = ctx.component.collapsible;
        if (!collapsible || collapsible.item)
            return this.success();
        const { args, return: rt } = await this["resolveMultipleArgs"](ctx, 0, 1, 3);
        if (!this["isValidReturnType"](rt))
            return rt;
        const [label, desc, expand] = args;
        const item = new discord_js_1.CollapsibleItemBuilder()
            .setLabel(label)
            .setExpanded(Boolean(expand));
        if (desc)
            item.setDescription(desc);
        collapsible.item = item;
        const code = this.data.fields[2];
        const resolved = await this["resolveCode"](ctx, code);
        if (!this["isValidReturnType"](resolved))
            return resolved;
        (0, components_1.addActionRow)(ctx);
        delete collapsible.item;
        collapsible.parent.addItems(item);
        return this.success();
    },
});
//# sourceMappingURL=addCollapsibleItem.js.map