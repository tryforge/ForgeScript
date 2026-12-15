"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$emojiGuildID",
    version: "1.0.0",
    description: "Returns the guild id of an emoji",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "emoji ID",
            description: "The emoji to return its guild id",
            rest: false,
            type: structures_1.ArgType.GuildEmoji,
            required: true,
        },
    ],
    output: structures_1.ArgType.Guild,
    execute(ctx, [em]) {
        const emoji = em ?? ctx.emoji;
        return this.success(emoji instanceof discord_js_1.GuildEmoji ? emoji.guild.id : null);
    },
});
//# sourceMappingURL=emojiGuildID.js.map