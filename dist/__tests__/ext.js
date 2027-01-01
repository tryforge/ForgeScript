"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2027 BotForge
*/
Object.defineProperty(exports, "__esModule", { value: true });
exports.MyExtension = exports.RndManager = void 0;
const node_path_1 = require("node:path");
const managers_1 = require("../managers");
const ForgeExtension_1 = require("../structures/forge/ForgeExtension");
class RndManager extends managers_1.BaseCommandManager {
    handlerName = "cope";
}
exports.RndManager = RndManager;
// Just a ext test
class MyExtension extends ForgeExtension_1.ForgeExtension {
    name = "UwU";
    displayName = "UwU";
    description = "Some description";
    version = "1.0.0";
    random;
    init(client) {
        this.load((0, node_path_1.join)(__dirname, "custom"));
        this.random = new RndManager(client);
    }
}
exports.MyExtension = MyExtension;
//# sourceMappingURL=ext.js.map