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
    name: "$guildIDs",
    version: "1.0.0",
    description: "Returns all guilds the bot is in",
    aliases: ["$serverIDs"],
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "separator",
            description: "The separator to use for each guild",
            type: structures_1.ArgType.String,
            required: true,
            rest: false,
            default: ", "
        },
    ],
    output: (0, array_1.default)(),
    execute(ctx, [sep]) {
        return this.success(ctx.client.guilds.cache.map((x) => x.id).join(sep ?? ", "));
    },
});
//# sourceMappingURL=guildIDs.js.map