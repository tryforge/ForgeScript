"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$memberAvatar",
    version: "1.0.0",
    description: "Returns the avatar of a member",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to pull member from",
            rest: false,
            type: structures_1.ArgType.Guild,
            required: true,
        },
        {
            name: "user ID",
            description: "The user to retrieve the avatar",
            rest: false,
            required: true,
            pointer: 0,
            type: structures_1.ArgType.Member,
        },
        {
            name: "size",
            description: "The size to use for the image",
            rest: false,
            type: structures_1.ArgType.Number,
        },
        {
            name: "extension",
            description: "The extension to use for the image",
            rest: false,
            type: structures_1.ArgType.String,
        },
    ],
    output: structures_1.ArgType.URL,
    execute(ctx, [guild, user, size, ext]) {
        guild ??= ctx.guild ?? ctx.interaction?.guild ?? null;
        const member = user ?? ctx.member ?? ctx.interaction?.member;
        if (!member)
            return this.success();
        if (member instanceof discord_js_1.GuildMember)
            return this.success(member.displayAvatarURL());
        if (guild && member.avatar) {
            return this.success(new discord_js_1.CDN().guildMemberAvatar(guild.id, member.user.id, member.avatar, {
                extension: ext || undefined,
                size: size || 2048,
            }));
        }
        return this.success(member.user.avatar
            ? new discord_js_1.CDN().avatar(member.user.id, member.user.avatar, {
                extension: ext || undefined,
                size: size || 2048,
            })
            : null);
    },
});
//# sourceMappingURL=memberAvatar.js.map