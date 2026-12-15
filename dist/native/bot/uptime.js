"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$uptime",
    version: "1.0.0",
    description: "Returns the uptime of the client",
    aliases: [
        "$botUptime",
        "$clientUptime"
    ],
    unwrap: false,
    output: structures_1.ArgType.Number,
    execute(ctx) {
        return this.success(ctx.client.uptime);
    },
});
//# sourceMappingURL=uptime.js.map