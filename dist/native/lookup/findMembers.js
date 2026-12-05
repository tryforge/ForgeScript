"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const array_1 = __importDefault(require("../../functions/array"));
const member_1 = require("../../properties/member");
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$findMembers",
    version: "1.4.0",
    description: "Finds member of a guild using a query",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to find members on",
            type: structures_1.ArgType.Guild,
            rest: false,
            required: true,
        },
        {
            name: "query",
            description: "The id, mention or member name to find",
            rest: false,
            type: structures_1.ArgType.String,
            required: true,
        },
        {
            name: "limit",
            description: "The limit of results",
            rest: false,
            type: structures_1.ArgType.Number,
            default: 10
        },
        {
            name: "property",
            description: "The property to return",
            rest: false,
            type: structures_1.ArgType.Enum,
            enum: member_1.MemberProperty,
            default: member_1.MemberProperty.id
        },
        {
            name: "separator",
            description: "The separator to use for every result",
            rest: false,
            type: structures_1.ArgType.String,
            default: ", "
        },
    ],
    output: (0, array_1.default)(),
    async execute(ctx, [guild, query, limit, en, sep]) {
        limit ||= 10;
        en ||= member_1.MemberProperty.id;
        const search = await guild.members.search({ limit, query }).catch(ctx.noop);
        return this.success(search?.map((x) => member_1.MemberProperties[en](x)).join(sep ?? ", "));
    },
});
//# sourceMappingURL=findMembers.js.map