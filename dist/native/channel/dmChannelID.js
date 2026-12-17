"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$dmChannelID",
    version: "1.0.0",
    description: "Returns the DM channel id of a user",
    brackets: false,
    unwrap: true,
    args: [
        {
            name: "user ID",
            description: "The user to get the dm channel",
            rest: false,
            required: true,
            type: structures_1.ArgType.User,
        },
    ],
    output: structures_1.ArgType.Channel,
    async execute(ctx, [user]) {
        const dm = await (user ?? ctx.user)?.createDM().catch(ctx.noop);
        return this.success(dm ? dm.id : null);
    },
});
//# sourceMappingURL=dmChannelID.js.map