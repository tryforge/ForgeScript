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
    name: "$roleNames",
    version: "1.0.0",
    description: "Returns the role names of a guild",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to return the roles of",
            rest: false,
            type: structures_1.ArgType.Guild,
            required: true,
        },
        {
            name: "separator",
            description: "The separator to use for each role",
            rest: false,
            required: true,
            type: structures_1.ArgType.String,
            default: ", "
        },
    ],
    output: (0, array_1.default)(),
    execute(ctx, [guild, sep]) {
        return this.success((guild ?? ctx.guild)?.roles.cache
            .filter((r) => r.guild.id !== r.id)
            .map((x) => x.name)
            .join(sep ?? ", "));
    },
});
//# sourceMappingURL=roleNames.js.map