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
    name: "$requestChannelInfo",
    version: "2.9.0",
    description: "Requests channel data for channels in a guild via gateway",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to request channels for",
            rest: false,
            required: true,
            type: structures_1.ArgType.Guild
        },
        {
            name: "separator",
            description: "The separator to use for each channel",
            rest: false,
            type: structures_1.ArgType.String,
            default: ", "
        },
        {
            name: "fields",
            description: "The gateway fields to request",
            rest: true,
            required: true,
            type: structures_1.ArgType.Enum,
            enum: discord_js_1.GatewayRequestChannelInfoField
        },
    ],
    output: (0, array_1.default)(),
    async execute(ctx, [guild, sep, fields]) {
        const channels = await guild.requestChannelInfo({ fields }).catch(ctx.noop);
        return this.success(channels?.map((x) => x.id).join(sep ?? ", "));
    },
});
//# sourceMappingURL=requestChannelInfo.js.map