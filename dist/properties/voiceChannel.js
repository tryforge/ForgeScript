"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VoiceChannelProperties = exports.VoiceChannelProperty = void 0;
const discord_js_1 = require("discord.js");
const defineProperties_1 = __importDefault(require("../functions/defineProperties"));
var VoiceChannelProperty;
(function (VoiceChannelProperty) {
    VoiceChannelProperty["id"] = "id";
    VoiceChannelProperty["name"] = "name";
    VoiceChannelProperty["type"] = "type";
    VoiceChannelProperty["bitrate"] = "bitrate";
    VoiceChannelProperty["members"] = "members";
    VoiceChannelProperty["timestamp"] = "timestamp";
    VoiceChannelProperty["url"] = "url";
    VoiceChannelProperty["nsfw"] = "nsfw";
    VoiceChannelProperty["full"] = "full";
    VoiceChannelProperty["flags"] = "flags";
    VoiceChannelProperty["parentID"] = "parentID";
    VoiceChannelProperty["position"] = "position";
    VoiceChannelProperty["rawPosition"] = "rawPosition";
    VoiceChannelProperty["slowmode"] = "slowmode";
    VoiceChannelProperty["viewable"] = "viewable";
    VoiceChannelProperty["joinable"] = "joinable";
    VoiceChannelProperty["speakable"] = "speakable";
    VoiceChannelProperty["deletable"] = "deletable";
    VoiceChannelProperty["manageable"] = "manageable";
    VoiceChannelProperty["lastMessageID"] = "lastMessageID";
    VoiceChannelProperty["videoQualityMode"] = "videoQualityMode";
    VoiceChannelProperty["startTimestamp"] = "startTimestamp";
    VoiceChannelProperty["userLimit"] = "userLimit";
    VoiceChannelProperty["rtcRegion"] = "rtcRegion";
    VoiceChannelProperty["status"] = "status";
})(VoiceChannelProperty || (exports.VoiceChannelProperty = VoiceChannelProperty = {}));
exports.VoiceChannelProperties = (0, defineProperties_1.default)({
    id: (i) => i?.id,
    name: (i) => i?.name,
    type: (i) => discord_js_1.ChannelType[i?.type],
    bitrate: (i) => i?.bitrate,
    members: (i, sep) => i?.members.map((x) => x.id).join(sep ?? ", "),
    timestamp: (i) => i?.createdTimestamp,
    url: (i) => i?.url,
    full: (i) => i?.full ?? false,
    nsfw: (i) => i?.nsfw ?? false,
    flags: (i, sep) => i?.flags?.toArray().join(sep ?? ", "),
    parentID: (i) => i?.parentId,
    position: (i) => i?.position,
    rawPosition: (i) => i?.rawPosition,
    slowmode: (i) => i?.rateLimitPerUser ?? 0,
    viewable: (i) => i?.viewable ?? false,
    joinable: (i) => i?.joinable ?? false,
    speakable: (i) => i?.speakable ?? false,
    deletable: (i) => i?.deletable ?? false,
    manageable: (i) => i?.manageable ?? false,
    lastMessageID: (i) => i?.lastMessageId,
    videoQualityMode: (i) => discord_js_1.VideoQualityMode[i?.videoQualityMode],
    startTimestamp: (i) => i?.voiceStartTimestamp,
    userLimit: (i) => i?.userLimit,
    rtcRegion: (i) => i?.rtcRegion,
    status: (i) => i?.status,
});
//# sourceMappingURL=voiceChannel.js.map