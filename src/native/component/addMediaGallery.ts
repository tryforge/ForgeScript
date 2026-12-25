/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ComponentType, ContainerBuilder, MediaGalleryBuilder } from "discord.js"
import { ArgType, type IExtendedCompiledFunctionField, NativeFunction } from "../../structures"
import { addActionRow, isInsideExclusiveComponent } from "../../functions/components"

export default new NativeFunction({
    name: "$addMediaGallery",
    version: "2.4.0",
    description: "Adds a new media gallery component",
    unwrap: false,
    brackets: true,
    args: [
        {
            name: "items",
            description: "The media items to add",
            rest: false,
            required: true,
            type: ArgType.String,
        },
    ],
    async execute(ctx) {
        if (isInsideExclusiveComponent(ctx)) return this.success()

        addActionRow(ctx)
        const comp = ctx.container.components.at(-1)
        const item = ctx.component.collapsible?.item
        const gallery = new MediaGalleryBuilder()
        ctx.component.gallery = gallery

        const code = this.data.fields[0] as IExtendedCompiledFunctionField
        const resolved = await this.resolveCode(ctx, code)

        delete ctx.component.gallery
        if (!this.isValidReturnType(resolved)) return resolved

        if (item) item.addMediaGalleryComponents(gallery)
        else if (comp instanceof ContainerBuilder && ctx.container.isInside(ComponentType.Container))
            comp.addMediaGalleryComponents(gallery)
        else ctx.container.components.push(gallery)

        return this.success()
    },
})