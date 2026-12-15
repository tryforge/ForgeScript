"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$deleteStickers",
    version: "1.0.0",
    description: "Deletes given stickers, returns the count of stickers deleted",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to delete stickers from",
            rest: false,
            required: true,
            type: structures_1.ArgType.Guild,
        },
        {
            name: "stickers",
            description: "The stickers to delete",
            rest: true,
            required: true,
            type: structures_1.ArgType.String,
        },
    ],
    output: structures_1.ArgType.Number,
    async execute(ctx, [g, stickers]) {
        let count = 0;
        for (let i = 0, len = stickers.length; i < len; i++) {
            const sticker = stickers[i];
            const success = await g.stickers.delete(sticker, ctx.reason).then(() => true).catch(ctx.noop);
            if (success)
                count++;
        }
        return this.success(count);
    },
});
//# sourceMappingURL=deleteStickers.js.map