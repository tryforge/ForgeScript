/*
* SPDX-License-Identifier: LGPL-3.0-or-later
* Copyright © 2026 BotForge
*/

import { RESTPostAPIApplicationCommandsJSONBody } from "discord.js"
import { Compiler, IExtendedCompilationResult } from "../../core"
import { IApplicationCommandData, RegistrationType } from "../../managers/ApplicationCommandManager"
import { ErrorType, ForgeError } from "../forge/ForgeError"

export class ApplicationCommand {
    #compiled?: IExtendedCompilationResult

    public constructor(public readonly options: IApplicationCommandData) {
        if (options.code !== undefined && typeof options.code !== "string")
            throw new ForgeError(null, ErrorType.InvalidPropertyType, "code", "string", this.path)
    }

    public get compiled() {
        return this.#compiled ??= Compiler.compile(this.options.code, this.options.path)
    }

    public get name() {
        return this.options.data.name
    }

    public get path() {
        return this.options.path ?? "index file"
    }

    public get registrationType() {
        return this.options.type ?? RegistrationType.Global
    }

    public mustRegisterAs(type: Exclude<RegistrationType, RegistrationType.All>) {
        return this.registrationType === RegistrationType.All || this.registrationType === type
    }

    public toJSON(): RESTPostAPIApplicationCommandsJSONBody {
        if (!this.options.data)
            throw new ForgeError(null, ErrorType.MissingApplicationCommandData, this.path)

        return "toJSON" in this.options.data ? this.options.data.toJSON() : this.options.data
    }
}