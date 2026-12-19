/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { execFileSync } from "child_process"
import prompt from "./prompt"

async function main() {
    const input = (await prompt("Write the branch name to use for docs (defaults to dev): ")).trim()
    const branch = input === "main" ? "main" : "dev"

    execFileSync(
        process.platform === "win32" ? "npx.cmd" : "npx",
        ["typedoc", "--gitRevision", branch],
        { stdio: "inherit", shell: process.platform === "win32" }
    )
}

// Nothing
main().catch((err) => {
    console.error(err)
    process.exit(1)
})