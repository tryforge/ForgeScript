/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { Invite, InviteTargetType, InviteTargetUsersJobStatus, InviteType, TargetUsersJobStatusForInvite } from "discord.js"
import defineProperties from "../functions/defineProperties"

export enum InviteProperty {
    authorID = "authorID",
    channelID = "channelID",
    guildID = "guildID",
    uses = "uses",
    maxUses = "maxUses",
    maxAge = "maxAge",
    timestamp = "timestamp",
    code = "code",
    url = "url",
    type = "type",
    expiresTimestamp = "expiresTimestamp",
    temporary = "temporary",
    deletable = "deletable",
    memberCount = "memberCount",
    presenceCount = "presenceCount",
    targetType = "targetType",
    targetUser = "targetUser",
    roles = "roles",
}

export const InviteProperties = defineProperties<typeof InviteProperty, Invite>({
    authorID: (i) => i?.inviterId,
    channelID: (i) => i?.channelId,
    guildID: (i) => i?.guild?.id,
    maxUses: (i) => i?.maxUses,
    uses: (i) => i?.uses,
    maxAge: (i) => i?.maxAge,
    timestamp: (i) => i?.createdTimestamp,
    code: (i) => i?.code,
    url: (i) => i?.url,
    type: (i) => InviteType[i?.type!],
    expiresTimestamp: (i) => i?.expiresTimestamp,
    temporary: (i) => i?.temporary,
    deletable: (i) => i?.deletable,
    memberCount: (i) => i?.memberCount,
    presenceCount: (i) => i?.presenceCount,
    targetType: (i) => InviteTargetType[i?.targetType!],
    targetUser: (i) => i?.targetUser?.id,
    roles: (i, sep) => i?.roles?.map((x) => x.id).join(sep || ", "),
})

export enum InviteTargetUsersJobStatusProperty {
    completedTimestamp = "completedTimestamp",
    createdTimestamp = "createdTimestamp",
    errorMessage = "errorMessage",
    processedUsers = "processedUsers",
    status = "status",
    totalUsers = "totalUsers"
}

export const InviteTargetUsersJobStatusProperties = defineProperties<typeof InviteTargetUsersJobStatusProperty, TargetUsersJobStatusForInvite>({
    completedTimestamp: (i) => i?.completedAt?.getTime(),
    createdTimestamp: (i) => i?.createdAt?.getTime(),
    errorMessage: (i) => i?.errorMessage,
    processedUsers: (i) => i?.processedUsers,
    status: (i) => i?.status ? InviteTargetUsersJobStatus[i?.status] : null,
    totalUsers: (i) => i?.totalUsers
})