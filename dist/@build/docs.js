"use strict";
/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const child_process_1 = require("child_process");
const prompt_1 = __importDefault(require("./prompt"));
async function main() {
    const input = (await (0, prompt_1.default)("Write the branch name to use for docs (defaults to dev): ")).trim();
    const branch = input === "main" ? "main" : "dev";
    (0, child_process_1.execFileSync)(process.platform === "win32" ? "npx.cmd" : "npx", ["typedoc", "--gitRevision", branch], { stdio: "inherit", shell: process.platform === "win32" });
}
// Nothing
main().catch((err) => {
    console.error(err);
    process.exit(1);
});
//# sourceMappingURL=docs.js.map