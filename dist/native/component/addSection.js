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
    name: "$addSection",
    version: "2.4.0",
    description: "Adds a new section component",
    unwrap: false,
    brackets: true,
    args: [
        {
            name: "components",
            description: "The components and accessory to add",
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
        const item = ctx.component.collapsible?.item;
        const section = new discord_js_1.SectionBuilder();
        ctx.component.section = section;
        ctx.container.inside.push(discord_js_1.ComponentType.Section);
        const code = this.data.fields[0];
        const resolved = await this.resolveCode(ctx, code);
        delete ctx.component.section;
        ctx.container.inside.pop();
        if (!this.isValidReturnType(resolved))
            return resolved;
        if (item)
            item.addSectionComponents(section);
        else if (comp instanceof discord_js_1.ContainerBuilder && ctx.container.isInside(discord_js_1.ComponentType.Container))
            comp.addSectionComponents(section);
        else
            ctx.container.components.push(section);
        return this.success();
    },
});
//# sourceMappingURL=addSection.js.map