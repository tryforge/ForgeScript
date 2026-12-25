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
    name: "$addCollapsible",
    version: "2.9.0",
    description: "Adds a new collapsible component",
    unwrap: false,
    brackets: true,
    args: [
        {
            name: "items",
            description: "The collapsible items to add",
            rest: false,
            required: true,
            type: structures_1.ArgType.String,
        },
    ],
    async execute(ctx) {
        if ((0, components_1.isInsideExclusiveComponent)(ctx))
            return this.success();
        (0, components_1.addActionRow)(ctx);
        const comp = ctx.container.components.at(-1);
        const parent = new discord_js_1.CollapsibleBuilder();
        ctx.component.collapsible = { parent };
        const code = this.data.fields[0];
        const resolved = await this.resolveCode(ctx, code);
        delete ctx.component.collapsible;
        if (!this.isValidReturnType(resolved))
            return resolved;
        if (comp instanceof discord_js_1.ContainerBuilder && ctx.container.isInside(discord_js_1.ComponentType.Container))
            comp.addCollapsibleComponents(parent);
        else
            ctx.container.components.push(parent);
        return this.success();
    },
});
//# sourceMappingURL=addCollapsible.js.map