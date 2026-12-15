"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$stickerFormat",
    version: "1.4.0",
    description: "Returns the format of a sticker",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "sticker ID",
            description: "The sticker to get format of",
            rest: false,
            required: true,
            type: structures_1.ArgType.Sticker
        }
    ],
    output: discord_js_1.StickerFormatType,
    execute(ctx, [sticker]) {
        sticker ??= ctx.sticker;
        return this.success(sticker ? discord_js_1.StickerFormatType[sticker.format] : null);
    },
});
//# sourceMappingURL=stickerFormat.js.map