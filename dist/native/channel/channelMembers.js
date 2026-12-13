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
    name: "$channelMembers",
    version: "1.5.0",
    description: "Returns the members of a channel",
    unwrap: true,
    output: (0, array_1.default)(),
    brackets: false,
    args: [
        {
            name: "channel ID",
            description: "The channel to get its members",
            rest: false,
            required: true,
            type: structures_1.ArgType.Channel,
        },
        {
            name: "separator",
            description: "The separator to use for each member",
            rest: false,
            type: structures_1.ArgType.String,
            default: ", "
        },
    ],
    execute(ctx, [ch, sep]) {
        const chan = ch ?? ctx.channel;
        return this.success(chan && "members" in chan
            ? chan.members?.map(member => member.id).join(sep ?? ", ")
            : null);
    },
});
//# sourceMappingURL=channelMembers.js.map