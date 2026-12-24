"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const voiceChannel_1 = require("../../properties/voiceChannel");
const structures_1 = require("../../structures");
const array_1 = __importDefault(require("../../functions/array"));
exports.default = new structures_1.NativeFunction({
    name: "$voiceChannels",
    version: "2.9.0",
    description: "Retrieves data from an event whose context was a voice channels info event",
    brackets: true,
    unwrap: true,
    args: [
        {
            name: "property",
            description: "The property to pull",
            rest: false,
            type: structures_1.ArgType.Enum,
            enum: voiceChannel_1.VoiceChannelProperty,
            required: true,
        },
        {
            name: "separator",
            description: "The separator to use for every property",
            rest: false,
            type: structures_1.ArgType.String,
            default: ", "
        },
    ],
    output: (0, array_1.default)(),
    execute(ctx, [prop, sep]) {
        return this.success(ctx.states?.voiceChannels?.new?.map((x) => voiceChannel_1.VoiceChannelProperties[prop](x, sep)).join(sep ?? ", "));
    },
});
//# sourceMappingURL=voiceChannels.js.map