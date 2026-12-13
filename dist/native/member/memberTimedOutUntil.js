"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$memberTimedOutUntil",
    version: "1.5.0",
    description: "Returns the timestamp until a member is timed out",
    aliases: ["$timedOutUntil"],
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
            description: "The member to get timeout timestamp for",
            rest: false,
            type: structures_1.ArgType.Member,
            pointer: 0,
            required: true,
        },
    ],
    output: structures_1.ArgType.Number,
    execute(ctx, [, user]) {
        const member = user ?? ctx.member;
        const intMember = ctx.interaction?.member;
        return this.success(member instanceof discord_js_1.GuildMember
            ? member.communicationDisabledUntil?.getTime() ?? 0
            : ((!(intMember instanceof discord_js_1.GuildMember) && intMember?.communication_disabled_until)
                ? new Date(intMember.communication_disabled_until).getTime()
                : 0));
    },
});
//# sourceMappingURL=memberTimedOutUntil.js.map