/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import type { Embed } from "discord.js"
import defineProperties from "../functions/defineProperties"

export enum EmbedProperty {
    title = "title",
    titleURL = "titleURL",
    authorName = "authorName",
    authorIcon = "authorIcon",
    authorURL = "authorURL",
    footerText = "footerText",
    footerIcon = "footerIcon",
    description = "description",
    color = "color",
    image = "image",
    video = "video",
    audio = "audio",
    thumbnail = "thumbnail",
    timestamp = "timestamp",
    fieldName = "fieldName",
    fieldInline = "fieldInline",
    fieldValue = "fieldValue",
    providerName = "providerName",
    providerURL = "providerURL",
    length = "length",
}

export const EmbedProperties = defineProperties<typeof EmbedProperty, Embed>({
    title: (i) => i?.title,
    titleURL: (i) => i?.url,
    authorName: (i) => i?.author?.name,
    authorIcon: (i) => i?.author?.iconURL,
    authorURL: (i) => i?.author?.url,
    footerText: (i) => i?.footer?.text,
    footerIcon: (i) => i?.footer?.iconURL,
    description: (i) => i?.description,
    color: (i) => i?.hexColor,
    image: (i) => i?.image?.url,
    video: (i) => i?.video?.url,
    audio: (i) => i?.audio?.url,
    thumbnail: (i) => i?.thumbnail?.url,
    timestamp: (i) => i?.timestamp,
    fieldName: (i, _, index) => i?.fields?.[index!].name,
    fieldValue: (i, _, index) => i?.fields?.[index!].value,
    fieldInline: (i, _, index) => i?.fields?.[index!].inline,
    providerName: (i) => i?.provider?.name,
    providerURL: (i) => i?.provider?.url,
    length: (i) => i?.length,
})
