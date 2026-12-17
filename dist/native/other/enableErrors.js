"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$enableErrors",
    version: "2.9.0",
    description: "Enables possible outcoming errors that are sent to channel",
    unwrap: false,
    execute(ctx) {
        ctx.runtime.redirectErrorsToConsole = false;
        return this.success();
    },
});
//# sourceMappingURL=enableErrors.js.map