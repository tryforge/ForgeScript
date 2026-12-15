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
    name: "$roleTags",
    version: "1.3.0",
    description: "Returns all tags of a role",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to pull role from",
            rest: false,
            type: structures_1.ArgType.Guild,
            required: true,
        },
        {
            name: "role ID",
            description: "The role to return its tags",
            rest: false,
            type: structures_1.ArgType.Role,
            pointer: 0,
            required: true,
        },
        {
            name: "separator",
            description: "The separator to use for every tag",
            type: structures_1.ArgType.String,
            required: false,
            rest: false,
            default: ", "
        },
    ],
    output: (0, array_1.default)(),
    execute(ctx, [, role, sep]) {
        role ??= ctx.role;
        return this.success(Object.entries(role?.tags ?? {}).filter((x) => x[1] === true).map((x) => x[0]).join(sep ?? ", "));
    },
});
//# sourceMappingURL=roleTags.js.map