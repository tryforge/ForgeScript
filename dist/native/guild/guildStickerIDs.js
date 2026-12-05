"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const array_1 = __importDefault(require("../../functions/array"));
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$guildStickerIDs",
    version: "1.3.0",
    description: "Returns every sticker id of the guild",
    aliases: ["$serverStickerIDs"],
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "guild ID",
            description: "The guild to get stickers from",
            rest: false,
            required: true,
            type: structures_1.ArgType.Guild,
        },
        {
            name: "separator",
            description: "The separator to use for every sticker",
            rest: false,
            type: structures_1.ArgType.String,
            default: ", "
        }
    ],
    output: (0, array_1.default)(),
    execute(ctx, [guild, sep]) {
        guild ??= ctx.guild;
        return this.success(guild?.stickers.cache.map((x) => x.id).join(sep ?? ", "));
    },
});
//# sourceMappingURL=guildStickerIDs.js.map