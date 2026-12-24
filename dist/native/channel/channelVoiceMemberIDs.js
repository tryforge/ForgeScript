"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
const array_1 = __importDefault(require("../../functions/array"));
exports.default = new structures_1.NativeFunction({
    name: "$channelVoiceMemberIDs",
    version: "1.4.0",
    description: "Returns the members that are connected to this voice channel",
    aliases: ["$channelMemberIDs"],
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "channel ID",
            description: "The channel to get members for",
            required: true,
            rest: false,
            type: structures_1.ArgType.Channel,
            check: (i) => i.isVoiceBased()
        },
        {
            name: "separator",
            description: "The separator to use for every id",
            rest: false,
            required: false,
            type: structures_1.ArgType.String,
            default: ", "
        }
    ],
    output: (0, array_1.default)(),
    execute(ctx, [chan, sep]) {
        chan ??= ctx.channel;
        return this.success(chan?.isVoiceBased() ? chan.members.map((x) => x.id).join(sep ?? ", ") : null);
    },
});
//# sourceMappingURL=channelVoiceMemberIDs.js.map