/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { VoiceChannel } from "discord.js"
import { ArgType, NativeFunction } from "../../structures"

export default new NativeFunction({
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
            type: ArgType.Guild,
        },
        {
            name: "sound ID",
            description: "The soundboard sound to send",
            rest: false,
            required: true,
            type: ArgType.SoundboardSound,
            pointer: 0,
        },
    ],
    output: ArgType.Boolean,
    async execute(ctx, [guild, sound]) {
        const voice = guild.members.me?.voice.channel
        return this.success(
            voice instanceof VoiceChannel
                ? !!(await voice.sendSoundboardSound(sound).then(() => true).catch(ctx.noop))
                : false
        )
    },
})