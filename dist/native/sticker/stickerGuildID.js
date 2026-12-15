"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$stickerGuildID",
    version: "1.4.0",
    description: "Returns the guild id of a sticker",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "sticker ID",
            description: "The sticker to pull guild of",
            rest: false,
            required: true,
            type: structures_1.ArgType.Sticker
        }
    ],
    output: structures_1.ArgType.Guild,
    execute(ctx, [sticker]) {
        return this.success((sticker ?? ctx.sticker)?.guildId);
    },
});
//# sourceMappingURL=stickerGuildID.js.map