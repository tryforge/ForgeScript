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
    name: "$addOverflowMenu",
    version: "2.9.0",
    description: "Adds a new overflow menu component",
    unwrap: false,
    brackets: true,
    args: [
        {
            name: "groups",
            description: "The overflow menu groups to add",
            rest: false,
            required: true,
            type: structures_1.ArgType.String,
        },
    ],
    async execute(ctx) {
        if ((0, components_1.isInsideExclusiveComponent)(ctx))
            return this.success();
        ctx.container.isComponentsV2 = true;
        const parent = new discord_js_1.OverflowMenuBuilder();
        ctx.component.overflow = { parent };
        const code = this.data.fields[0];
        const resolved = await this.resolveCode(ctx, code);
        delete ctx.component.overflow;
        if (!this.isValidReturnType(resolved))
            return resolved;
        if (ctx.container.isInside(discord_js_1.ComponentType.Section))
            ctx.component.section?.setOverflowMenuAccessory(parent);
        else
            ctx.container.actionRow?.addComponents(parent);
        return this.success();
    },
});
//# sourceMappingURL=addOverflowMenu.js.map