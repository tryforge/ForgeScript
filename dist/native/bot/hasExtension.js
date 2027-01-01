"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$hasExtension",
    version: "1.2.0",
    description: "Checks whether client has an extension",
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "name",
            description: "The extension name to check for",
            rest: false,
            required: true,
            type: structures_1.ArgType.String
        }
    ],
    output: structures_1.ArgType.Boolean,
    execute(ctx, [ext]) {
        return this.success(!!ctx.client.options.extensions?.some((x) => x.name === ext || x.constructor.name === ext));
    },
});
//# sourceMappingURL=hasExtension.js.map