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
    name: "$addTextDisplay",
    version: "2.4.0",
    description: "Adds a new text display component",
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "content",
            description: "The content of this text display",
            rest: false,
            required: true,
            type: structures_1.ArgType.String,
        },
    ],
    execute(ctx, [content]) {
        if ((0, components_1.isInsideExclusiveComponent)(ctx))
            return this.success();
        (0, components_1.addActionRow)(ctx);
        const comp = ctx.container.components.at(-1);
        const item = ctx.component.collapsible?.item;
        const text = new discord_js_1.TextDisplayBuilder().setContent(content);
        if (ctx.container.modal)
            ctx.container.modal.addTextDisplayComponents(text);
        else if (ctx.container.isInside(discord_js_1.ComponentType.Section))
            ctx.component.section?.addTextDisplayComponents(text);
        else if (item)
            item.addTextDisplayComponents(text);
        else if (comp instanceof discord_js_1.ContainerBuilder && ctx.container.isInside(discord_js_1.ComponentType.Container))
            comp.addTextDisplayComponents(text);
        else
            ctx.container.components.push(text);
        return this.success();
    },
});
//# sourceMappingURL=addTextDisplay.js.map