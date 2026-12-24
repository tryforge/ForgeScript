/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { ChannelType, VideoQualityMode, type VoiceChannel } from "discord.js"
import defineProperties from "../functions/defineProperties"

export enum VoiceChannelProperty {
    id = "id",
    name = "name",
    type = "type",
    bitrate = "bitrate",
    members = "members",
    timestamp = "timestamp",
    url = "url",
    nsfw = "nsfw",
    full = "full",
    flags = "flags",
    parentID = "parentID",
    position = "position",
    rawPosition = "rawPosition",
    slowmode = "slowmode",
    viewable = "viewable",
    joinable = "joinable",
    speakable = "speakable",
    deletable = "deletable",
    manageable = "manageable",
    lastMessageID = "lastMessageID",
    videoQualityMode = "videoQualityMode",
    startTimestamp = "startTimestamp",
    userLimit = "userLimit",
    rtcRegion = "rtcRegion",
    status = "status"
}

export const VoiceChannelProperties = defineProperties<typeof VoiceChannelProperty, VoiceChannel>({
    id: (i) => i?.id,
    name: (i) => i?.name,
    type: (i) => ChannelType[i?.type!],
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
    videoQualityMode: (i) => VideoQualityMode[i?.videoQualityMode!],
    startTimestamp: (i) => i?.voiceStartTimestamp,
    userLimit: (i) => i?.userLimit,
    rtcRegion: (i) => i?.rtcRegion,
    status: (i) => i?.status,
})