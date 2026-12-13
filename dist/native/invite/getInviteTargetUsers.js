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
const parseTargetUsers_1 = __importDefault(require("../../functions/parseTargetUsers"));
const array_1 = __importDefault(require("../../functions/array"));
exports.default = new structures_1.NativeFunction({
    name: "$getInviteTargetUsers",
    version: "2.9.0",
    description: "Returns the target users of an invite",
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "invite",
            description: "The invite to get target users for",
            type: structures_1.ArgType.Invite,
            required: true,
            rest: false
        },
        {
            name: "separator",
            description: "The separator to use for every id",
            rest: false,
            type: structures_1.ArgType.String,
            default: ", "
        }
    ],
    output: (0, array_1.default)(),
    async execute(ctx, [invite, sep]) {
        const buffer = await invite.fetchTargetUsers().catch(ctx.noop);
        if (!buffer)
            return this.success();
        return this.success((0, parseTargetUsers_1.default)(buffer).join(sep ?? ", "));
    },
});
//# sourceMappingURL=getInviteTargetUsers.js.map