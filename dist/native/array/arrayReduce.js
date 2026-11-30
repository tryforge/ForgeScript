"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$arrayReduce",
    version: "1.0.0",
    description: "Reduces an array of elements and returns the result",
    unwrap: false,
    output: structures_1.ArgType.Number,
    args: [
        {
            name: "name",
            description: "The variable that holds the array",
            rest: false,
            required: true,
            type: structures_1.ArgType.String,
        },
        {
            name: "variable",
            description: "The variable that holds the accumulated value, starts as the default value and is updated by every $return",
            rest: false,
            required: true,
            type: structures_1.ArgType.String,
        },
        {
            name: "other variable",
            description: "The variable to load the current element to",
            rest: false,
            required: true,
            type: structures_1.ArgType.String,
        },
        {
            name: "code",
            description: "The code to execute for every element, use $return to set the new accumulated value",
            rest: false,
            required: true,
            type: structures_1.ArgType.String,
        },
        {
            name: "default value",
            description: "The starting accumulated value",
            rest: false,
            type: structures_1.ArgType.Number,
        },
    ],
    experimental: true,
    brackets: true,
    async execute(ctx) {
        const code = this.data.fields[3];
        const { args, return: rt } = await this["resolveMultipleArgs"](ctx, 0, 1, 2, 4);
        if (!this["isValidReturnType"](rt))
            return rt;
        const [name, variable, otherVariable, defaultValue] = args;
        const arr = ctx.getEnvironmentKey(name);
        ctx.setEnvironmentKey(variable, defaultValue);
        if (Array.isArray(arr)) {
            for (let i = 0, len = arr.length; i < len; i++) {
                const el = arr[i];
                ctx.setEnvironmentKey(otherVariable, el);
                const rt = await this["resolveCode"](ctx, code);
                if (rt.return) {
                    ctx.setEnvironmentKey(variable, rt.value);
                }
                else if (!this["isValidReturnType"](rt))
                    return rt;
            }
        }
        return this.success(ctx.getEnvironmentKey(variable));
    },
});
//# sourceMappingURL=arrayReduce.js.map