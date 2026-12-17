"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const NativeFunction_1 = require("../../structures/@internal/NativeFunction");
exports.default = new NativeFunction_1.NativeFunction({
    name: "$customID",
    version: "1.0.0",
    description: "Returns the custom id of this interaction",
    unwrap: true,
    output: NativeFunction_1.ArgType.String,
    execute: function (ctx) {
        return this.success(ctx.interaction && "customId" in ctx.interaction ? ctx.interaction.customId : undefined);
    },
});
//# sourceMappingURL=customID.js.map