"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("../../core");
const DiscordEventHandler_1 = require("../../structures/extended/DiscordEventHandler");
exports.default = new DiscordEventHandler_1.DiscordEventHandler({
    name: "channelInfo",
    version: "2.9.0",
    description: "This event is fired when info for voice channels is requested",
    listener: async function (channels, guild) {
        const commands = this.commands.get("channelInfo");
        for (const command of commands) {
            core_1.Interpreter.run({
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
            });
        }
    },
    intents: ["Guilds"],
});
//# sourceMappingURL=channelInfo.js.map