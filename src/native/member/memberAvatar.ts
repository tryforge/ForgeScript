/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { CDN, GuildMember, ImageExtension, ImageSize } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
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
            type: ArgType.Guild,
            required: true,
        },
        {
            name: "user ID",
            description: "The user to retrieve the avatar",
            rest: false,
            required: true,
            pointer: 0,
            type: ArgType.Member,
        },
        {
            name: "size",
            description: "The size to use for the image",
            rest: false,
            type: ArgType.Number,
        },
        {
            name: "extension",
            description: "The extension to use for the image",
            rest: false,
            type: ArgType.String,
        },
    ],
    output: ArgType.URL,
    execute(ctx, [guild, user, size, ext]) {
        guild ??= ctx.guild ?? ctx.interaction?.guild ?? null
        const member = user ?? ctx.member ?? ctx.interaction?.member
        if (!member) return this.success()

        if (member instanceof GuildMember)
            return this.success(member.displayAvatarURL())

        if (guild && member.avatar) {
            return this.success(new CDN().guildMemberAvatar(guild.id, member.user.id, member.avatar, {
                extension: (ext as ImageExtension) || undefined,
                size: (size as ImageSize) || 2048,
            }))
        }

        return this.success(
            member.user.avatar
                ? new CDN().avatar(member.user.id, member.user.avatar, {
                    extension: (ext as ImageExtension) || undefined,
                    size: (size as ImageSize) || 2048,
                })
                : null
        )
    },
})