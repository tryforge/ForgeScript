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
exports.default = new structures_1.NativeFunction({
    name: "$removeInviteTargetUsers",
    version: "2.9.0",
    description: "Removes target users from an existing invite, returns bool",
    aliases: ["$removeInviteTargetUser"],
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "invite",
            description: "The code of the invite",
            type: structures_1.ArgType.Invite,
            required: true,
            rest: false
        },
        {
            name: "users",
            description: "The users to remove from the invite",
            rest: true,
            required: true,
            type: structures_1.ArgType.User
        }
    ],
    output: structures_1.ArgType.Boolean,
    async execute(ctx, [invite, users]) {
        const buffer = await invite.fetchTargetUsers().catch(ctx.noop);
        if (!buffer)
            return this.success(false);
        const existing = (0, parseTargetUsers_1.default)(buffer);
        const ids = new Set(users.map((x) => x.id));
        return this.success(!!(await invite.updateTargetUsers(existing.filter((id) => !ids.has(id))).then(() => true).catch(ctx.noop)));
    },
});
//# sourceMappingURL=removeInviteTargetUsers.js.map