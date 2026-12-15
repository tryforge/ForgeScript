"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$suppressErrors",
    version: "2.9.0",
    description: "Prevents errors from being sent to the channel, outputs them to console instead",
    unwrap: false,
    execute(ctx) {
        ctx.runtime.redirectErrorsToConsole = true;
        return this.success();
    },
});
//# sourceMappingURL=suppressErrors.js.map