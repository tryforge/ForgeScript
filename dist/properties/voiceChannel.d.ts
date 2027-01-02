import { type VoiceChannel } from "discord.js";
export declare enum VoiceChannelProperty {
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
export declare const VoiceChannelProperties: import("..").Properties<typeof VoiceChannelProperty, VoiceChannel>;
//# sourceMappingURL=voiceChannel.d.ts.map