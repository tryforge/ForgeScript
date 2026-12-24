/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { Interpreter } from "../../core"
import { DiscordEventHandler } from "../../structures/extended/DiscordEventHandler"

export default new DiscordEventHandler({
    name: "voiceChannelStartTimeUpdate",
    version: "2.9.0",
    description: "This event is fired when a voice channel start time is updated",
    listener: async function (old, newer) {
        const commands = this.commands.get("voiceChannelStartTimeUpdate")

        for (const command of commands) {
            Interpreter.run({
                obj: newer,
                command,
                client: this,
                states: {
                    channel: {
                        old,
                        new: newer,
                    },
                },
                data: command.compiled.code,
                args: [],
            })
        }
    },
    intents: ["GuildVoiceStates"],
})
