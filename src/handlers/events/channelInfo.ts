/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { Interpreter } from "../../core"
import { DiscordEventHandler } from "../../structures/extended/DiscordEventHandler"

export default new DiscordEventHandler({
    name: "channelInfo",
    version: "2.9.0",
    description: "This event is fired when info for voice channels is requested",
    listener: async function (channels, guild) {
        const commands = this.commands.get("channelInfo")

        for (const command of commands) {
            Interpreter.run({
                obj: guild,
                command,
                client: this,
                states: {
                    voiceChannels: {
                        new: channels
                    }
                },
                data: command.compiled.code,
                args: [],
            })
        }
    },
    intents: ["Guilds"],
})
