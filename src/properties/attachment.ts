/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/

import { Attachment } from "discord.js"
import defineProperties from "../functions/defineProperties"

export enum AttachmentProperty {
    id = "id",
    url = "url",
    name = "name",
    title = "title",
    flags = "flags",
    description = "description",
    contentType = "contentType",
    ephemeral = "ephemeral",
    spoiler = "spoiler",
    size = "size",
    width = "width",
    height = "height",
    waveform = "waveform",
    duration = "duration"
}

export const AttachmentProperties = defineProperties<typeof AttachmentProperty, Attachment>({
    id: (i) => i?.id,
    url: (i) => i?.url,
    name: (i) => i?.name,
    title: (i) => i?.title,
    flags: (i, sep) => i?.flags.toArray().join(sep ?? ", "),
    description: (i) => i?.description,
    contentType: (i) => i?.contentType,
    ephemeral: (i) => i?.ephemeral ?? false,
    spoiler: (i) => i?.spoiler ?? false,
    size: (i) => i?.size,
    width: (i) => i?.width,
    height: (i) => i?.height,
    waveform: (i) => i?.waveform,
    duration: (i) => i?.duration,
})