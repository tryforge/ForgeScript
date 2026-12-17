"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
const emojiCount_1 = require("../emoji/emojiCount");
exports.default = new structures_1.NativeFunction({
    name: "$guildEmojiCount",
    version: "1.0.0",
    description: "Returns the emoji count of a guild",
    aliases: ["$serverEmojiCount"],
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to get emotes from",
            rest: false,
            type: structures_1.ArgType.Guild,
            required: true,
        },
        {
            name: "type",
            description: "The type of the emotes to count",
            rest: false,
            type: structures_1.ArgType.Enum,
            enum: emojiCount_1.EmojiType
        },
    ],
    output: structures_1.ArgType.Number,
    execute(ctx, [guild, type]) {
        const emojis = (guild ?? ctx.guild)?.emojis.cache;
        return this.success(!type
            ? emojis?.size
            : emojis?.filter((emoji) => type === emojiCount_1.EmojiType.normal
                ? !emoji.animated
                : type === emojiCount_1.EmojiType.animated
                    ? emoji.animated
                    : true).size);
    },
});
//# sourceMappingURL=guildEmojiCount.js.map