"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$sendSoundboardSound",
    version: "2.9.0",
    description: "Sends a soundboard sound to a voice channel, returns bool",
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "channel ID",
            description: "The channel to send the sound to",
            rest: false,
            required: true,
            type: structures_1.ArgType.Channel,
            check: (i) => "sendSoundboardSound" in i,
        },
        {
            name: "sound ID",
            description: "The soundboard sound to send",
            rest: false,
            required: true,
            type: structures_1.ArgType.SoundboardSound,
            pointer: 2,
        },
        {
            name: "guild ID",
            description: "The guild to get soundboard sound from",
            rest: false,
            type: structures_1.ArgType.Guild,
        },
    ],
    output: structures_1.ArgType.Boolean,
    async execute(ctx, [voice, sound]) {
        return this.success(!!(await voice.sendSoundboardSound(sound).then(() => true).catch(ctx.noop)));
    },
});
//# sourceMappingURL=sendSoundboardSound.js.map