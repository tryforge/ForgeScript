"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmbedProperties = exports.EmbedProperty = void 0;
const defineProperties_1 = __importDefault(require("../functions/defineProperties"));
var EmbedProperty;
(function (EmbedProperty) {
    EmbedProperty["title"] = "title";
    EmbedProperty["titleURL"] = "titleURL";
    EmbedProperty["authorName"] = "authorName";
    EmbedProperty["authorIcon"] = "authorIcon";
    EmbedProperty["authorURL"] = "authorURL";
    EmbedProperty["footerText"] = "footerText";
    EmbedProperty["footerIcon"] = "footerIcon";
    EmbedProperty["description"] = "description";
    EmbedProperty["color"] = "color";
    EmbedProperty["image"] = "image";
    EmbedProperty["video"] = "video";
    EmbedProperty["audio"] = "audio";
    EmbedProperty["thumbnail"] = "thumbnail";
    EmbedProperty["timestamp"] = "timestamp";
    EmbedProperty["fieldName"] = "fieldName";
    EmbedProperty["fieldInline"] = "fieldInline";
    EmbedProperty["fieldValue"] = "fieldValue";
    EmbedProperty["providerName"] = "providerName";
    EmbedProperty["providerURL"] = "providerURL";
    EmbedProperty["length"] = "length";
})(EmbedProperty || (exports.EmbedProperty = EmbedProperty = {}));
exports.EmbedProperties = (0, defineProperties_1.default)({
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
    fieldName: (i, _, index) => i?.fields?.[index].name,
    fieldValue: (i, _, index) => i?.fields?.[index].value,
    fieldInline: (i, _, index) => i?.fields?.[index].inline,
    providerName: (i) => i?.provider?.name,
    providerURL: (i) => i?.provider?.url,
    length: (i) => i?.length,
});
//# sourceMappingURL=embed.js.map