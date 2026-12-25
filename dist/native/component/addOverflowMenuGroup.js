"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$addOverflowMenuGroup",
    version: "2.9.0",
    description: "Adds a new group to the current overflow menu",
    unwrap: false,
    brackets: true,
    args: [
        {
            name: "label",
            description: "The label of this group",
            rest: false,
            type: structures_1.ArgType.String,
        },
        {
            name: "items",
            description: "The menu action items to add",
            rest: true,
            required: true,
            type: structures_1.ArgType.String,
        },
    ],
    async execute(ctx) {
        const { overflow } = ctx.component;
        if (!overflow || overflow.group)
            return this.success();
        const { args, return: rt } = await this.resolveMultipleArgs(ctx, 0);
        if (!this.isValidReturnType(rt))
            return rt;
        const [label] = args;
        const group = new discord_js_1.OverflowMenuGroupBuilder();
        if (label)
            group.setLabel(label);
        overflow.group = group;
        const code = this.data.fields[1];
        const resolved = await this.resolveCode(ctx, code);
        delete overflow.group;
        if (!this.isValidReturnType(resolved))
            return resolved;
        overflow.parent.addGroups(group);
        return this.success();
    },
});
//# sourceMappingURL=addOverflowMenuGroup.js.map