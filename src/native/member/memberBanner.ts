/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { CDN, GuildMember, ImageExtension, ImageSize } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
    name: "$memberBanner",
    version: "2.1.0",
    description: "Returns the banner of a member",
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
            description: "The member to retrieve the banner",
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
    async execute(ctx, [guild, user, size, ext]) {
        guild ??= ctx.guild ?? ctx.interaction?.guild ?? null
        const member = user ?? ctx.member ?? ctx.interaction?.member
        if (!member) return this.success()

        if (member instanceof GuildMember) {
            if (member.displayBannerURL() === null) await member.fetch()
            return this.success(member.displayBannerURL())
        }

        if (guild && member.banner) {
            return this.success(new CDN().guildMemberBanner(guild.id, member.user.id, member.banner, {
                extension: (ext as ImageExtension) || undefined,
                size: (size as ImageSize) || 2048,
            }))
        }

        const banner = member.user.banner ?? (await ctx.client.users.fetch(member.user.id)).banner
        return this.success(
            banner
                ? new CDN().banner(member.user.id, banner, {
                    extension: (ext as ImageExtension) || undefined,
                    size: (size as ImageSize) || 2048,
                })
                : null
        )
    },
})