"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const structures_1 = require("../../structures");
const array_1 = __importDefault(require("../../functions/array"));
exports.default = new structures_1.NativeFunction({
    name: "$userBadges",
    version: "1.0.0",
    description: "Returns the public badges of a user",
    aliases: ["$userFlags"],
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "user ID",
            description: "The user to return its badges",
            required: true,
            rest: false,
            type: structures_1.ArgType.User,
        },
        {
            name: "separator",
            description: "The separator to use for every badge",
            rest: false,
            type: structures_1.ArgType.String,
            default: ", "
        },
    ],
    output: (0, array_1.default)(discord_js_1.UserFlags),
    async execute(ctx, [user, sep]) {
        return this.success((user ?? ctx.user)?.flags?.toArray().join(sep ?? ", "));
    },
});
//# sourceMappingURL=userBadges.js.map