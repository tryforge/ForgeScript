"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AttachmentProperties = exports.AttachmentProperty = void 0;
const defineProperties_1 = __importDefault(require("../functions/defineProperties"));
var AttachmentProperty;
(function (AttachmentProperty) {
    AttachmentProperty["id"] = "id";
    AttachmentProperty["url"] = "url";
    AttachmentProperty["name"] = "name";
    AttachmentProperty["title"] = "title";
    AttachmentProperty["flags"] = "flags";
    AttachmentProperty["description"] = "description";
    AttachmentProperty["contentType"] = "contentType";
    AttachmentProperty["ephemeral"] = "ephemeral";
    AttachmentProperty["spoiler"] = "spoiler";
    AttachmentProperty["size"] = "size";
    AttachmentProperty["width"] = "width";
    AttachmentProperty["height"] = "height";
    AttachmentProperty["waveform"] = "waveform";
    AttachmentProperty["duration"] = "duration";
})(AttachmentProperty || (exports.AttachmentProperty = AttachmentProperty = {}));
exports.AttachmentProperties = (0, defineProperties_1.default)({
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
});
//# sourceMappingURL=attachment.js.map