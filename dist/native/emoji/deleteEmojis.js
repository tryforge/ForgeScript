"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$deleteEmojis",
    version: "1.0.0",
    description: "Deletes given emojis from a guild, returns the count of emotes deleted",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to delete emotes from",
            rest: false,
            required: true,
            type: structures_1.ArgType.Guild,
        },
        {
            name: "emojis",
            description: "The emojis to delete",
            rest: true,
            required: true,
            type: structures_1.ArgType.String,
        },
    ],
    output: structures_1.ArgType.Number,
    async execute(ctx, [guild, emotes]) {
        let count = 0;
        for (let i = 0, len = emotes.length; i < len; i++) {
            const emote = emotes[i];
            const id = structures_1.CompiledFunction.CDNIdRegex.exec(emote)?.[2] ?? (0, discord_js_1.parseEmoji)(emote)?.id ?? emote;
            const success = await guild.emojis.delete(id, ctx.reason).then(() => true).catch(ctx.noop);
            if (success)
                count++;
        }
        return this.success(count);
    },
});
//# sourceMappingURL=deleteEmojis.js.map