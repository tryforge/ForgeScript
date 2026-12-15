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
    name: "$mentioned",
    version: "1.0.0",
    description: "Returns the mentioned users",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "index",
            description: "The index of the user",
            rest: false,
            type: structures_1.ArgType.Number,
            required: true,
        },
        {
            name: "return author",
            description: "Whether to return the author ID if not found",
            rest: false,
            type: structures_1.ArgType.Boolean,
        },
    ],
    output: (0, array_1.default)(),
    execute(ctx, [index, rt]) {
        const id = this.hasFields
            ? ctx.message?.mentions.users.at(index)?.id
            : ctx.message?.mentions.users.map((x) => x.id).join(", ");
        return this.success(id ?? (rt ? ctx.user?.id : null));
    },
});
//# sourceMappingURL=mentioned.js.map