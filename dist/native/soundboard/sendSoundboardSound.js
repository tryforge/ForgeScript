"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const structures_1 = require("../../structures");
exports.default = new structures_1.NativeFunction({
    name: "$sendSoundboardSound",
    version: "2.9.0",
    description: "Sends a soundboard sound to current voice channel, returns bool",
    unwrap: true,
    brackets: true,
    args: [
        {
            name: "guild ID",
            description: "The guild to get soundboard sound from",
            required: true,
            rest: false,
            type: structures_1.ArgType.Guild,
        },
        {
            name: "sound ID",
            description: "The soundboard sound to send",
            rest: false,
            required: true,
            type: structures_1.ArgType.SoundboardSound,
            pointer: 0,
        },
    ],
    output: structures_1.ArgType.Boolean,
    async execute(ctx, [guild, sound]) {
        const voice = guild.members.me?.voice.channel;
        return this.success(voice instanceof discord_js_1.VoiceChannel
            ? !!(await voice.sendSoundboardSound(sound).then(() => true).catch(ctx.noop))
            : false);
    },
});
//# sourceMappingURL=sendSoundboardSound.js.map