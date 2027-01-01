"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApplicationEmojiProperties = exports.ApplicationEmojiProperty = void 0;
const defineProperties_1 = __importDefault(require("../functions/defineProperties"));
var ApplicationEmojiProperty;
(function (ApplicationEmojiProperty) {
    ApplicationEmojiProperty["id"] = "id";
    ApplicationEmojiProperty["url"] = "url";
    ApplicationEmojiProperty["name"] = "name";
    ApplicationEmojiProperty["authorID"] = "authorID";
    ApplicationEmojiProperty["identifier"] = "identifier";
    ApplicationEmojiProperty["requiresColons"] = "requiresColons";
    ApplicationEmojiProperty["managed"] = "managed";
    ApplicationEmojiProperty["timestamp"] = "timestamp";
    ApplicationEmojiProperty["animated"] = "animated";
    ApplicationEmojiProperty["format"] = "format";
})(ApplicationEmojiProperty || (exports.ApplicationEmojiProperty = ApplicationEmojiProperty = {}));
exports.ApplicationEmojiProperties = (0, defineProperties_1.default)({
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
});
//# sourceMappingURL=applicationEmoji.js.map