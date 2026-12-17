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
    name: "$guildMemberIDs",
    version: "1.4.0",
    description: "Returns all cached member ids of a guild",
    aliases: [
        "$memberIDs",
        "$serverMemberIDs"
    ],
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to pull members from",
            rest: false,
            required: true,
            type: structures_1.ArgType.Guild,
        },
        {
            name: "separator",
            description: "The separator to use for each member",
            rest: false,
            type: structures_1.ArgType.String,
            default: ", "
        }
    ],
    output: (0, array_1.default)(),
    execute(ctx, [guild, sep]) {
        guild ??= ctx.guild;
        return this.success(guild?.members.cache.map((x) => x.id).join(sep ?? ", "));
    },
});
//# sourceMappingURL=guildMemberIDs.js.map