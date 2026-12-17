"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$guildChannelID",
    version: "1.4.0",
    description: "Gets the guild channel id of a channel name",
    unwrap: true,
    brackets: false,
    args: [
        {
            name: "guild ID",
            description: "The guild to pull channel from",
            required: true,
            rest: false,
            type: structures_1.ArgType.Guild,
        },
        {
            name: "name",
            description: "The channel name to get its id",
            required: true,
            rest: false,
            type: structures_1.ArgType.String,
        },
    ],
    output: structures_1.ArgType.Channel,
    execute(ctx, [guild, str]) {
        if (!this.hasFields)
            return this.success(ctx.channel?.id);
        return this.success(guild?.channels.cache.find((x) => x.name === str)?.id);
    },
});
//# sourceMappingURL=guildChannelID.js.map