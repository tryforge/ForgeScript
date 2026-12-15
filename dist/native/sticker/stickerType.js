"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$stickerType",
    version: "1.4.0",
    description: "Returns the type of a sticker",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "sticker ID",
            description: "The sticker to get type of",
            rest: false,
            required: true,
            type: structures_1.ArgType.Sticker
        }
    ],
    output: discord_js_1.StickerType,
    execute(ctx, [sticker]) {
        sticker ??= ctx.sticker;
        return this.success(sticker?.type ? discord_js_1.StickerType[sticker.type] : null);
    },
});
//# sourceMappingURL=stickerType.js.map