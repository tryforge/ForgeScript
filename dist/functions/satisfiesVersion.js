"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = default_1;
const semver_1 = require("semver");
function default_1(version, range) {
    return (0, semver_1.satisfies)(version.split("-")[0], range);
}
//# sourceMappingURL=satisfiesVersion.js.map