"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
const InviteTracker_1 = require("../../structures/trackers/InviteTracker");
exports.default = new structures_1.NativeFunction({
    name: "$inviterCode",
    version: "1.0.3",
    description: "Returns the invite code that was used by this person",
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "guild ID",
            description: "The guild to pull member from",
            rest: false,
            required: true,
            type: structures_1.ArgType.Guild,
        },
        {
            name: "user ID",
            description: "The member to get its invite code",
            rest: false,
            required: true,
            type: structures_1.ArgType.Member,
            pointer: 0
        },
    ],
    output: structures_1.ArgType.Invite,
    execute(ctx, [guild, member]) {
        guild ??= ctx.guild;
        member ??= ctx.member;
        return this.success(this.hasFields ? InviteTracker_1.InviteTracker.Inviters.get(guild.id)?.get(member.id)?.code : null);
    },
});
//# sourceMappingURL=inviterCode.js.map