/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { BaseChannel, VoiceChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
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
            type: ArgType.Channel,
            check: (i: BaseChannel) => "sendSoundboardSound" in i,
        },
        {
            name: "sound ID",
            description: "The soundboard sound to send",
            rest: false,
            required: true,
            type: ArgType.SoundboardSound,
            pointer: 2,
        },
        {
            name: "guild ID",
            description: "The guild to get soundboard sound from",
            rest: false,
            type: ArgType.Guild,
        },
    ],
    output: ArgType.Boolean,
    async execute(ctx, [voice, sound]) {
        return this.success(
            !!(await (voice as VoiceChannel).sendSoundboardSound(sound).then(() => true).catch(ctx.noop))
        )
    },
})