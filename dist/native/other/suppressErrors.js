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
    description: "Suppresses possible outcoming errors that are sent to the channel",
    aliases: ["$disableErrors"],
    brackets: false,
    unwrap: false,
    args: [
        {
            name: "code",
            description: "The code to execute if an error occurs",
            rest: false,
            required: true,
            type: structures_1.ArgType.String,
        },
        {
            name: "variable",
            description: "The variable to load the error message to",
            rest: false,
            type: structures_1.ArgType.String,
        },
    ],
    async execute(ctx) {
        const code = this.data.fields?.[0];
        if (!code) {
            ctx.runtime.redirectErrorsToConsole = true;
            ctx.runtime.errorCode = undefined;
            return this.success();
        }
        const { args, return: rt } = await this["resolveMultipleArgs"](ctx, 1);
        if (!this["isValidReturnType"](rt))
            return rt;
        const [name] = args;
        ctx.runtime.redirectErrorsToConsole = true;
        ctx.runtime.errorCode = async (c, error) => {
            if (name)
                c.setEnvironmentKey(name, error);
            return this["resolveCode"](c, code);
        };
        return this.success();
    },
});
//# sourceMappingURL=suppressErrors.js.map