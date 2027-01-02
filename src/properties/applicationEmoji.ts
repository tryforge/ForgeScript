/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import { ApplicationEmoji } from "discord.js"
import defineProperties from "../functions/defineProperties"

export enum ApplicationEmojiProperty {
    id = "id",
    url = "url",
    name = "name",
    authorID = "authorID",
    identifier = "identifier",
    requiresColons = "requiresColons",
    managed = "managed",
    timestamp = "timestamp",
    animated = "animated",
    format = "format",
}

export const ApplicationEmojiProperties = defineProperties<typeof ApplicationEmojiProperty, ApplicationEmoji>({
    id: (i) => i?.id,
    url: (i) => i?.imageURL(),
    name: (i) => i?.name,
    authorID: (i) => i?.author?.id,
    identifier: (i) => i?.identifier,
    managed: (i) => i?.managed,
    animated: (i) => i?.animated,
    format: (i) => i?.toString(),
    requiresColons: (i) => i?.requiresColons,
    timestamp: (i) => i?.createdTimestamp
})