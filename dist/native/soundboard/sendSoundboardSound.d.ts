import type { BaseChannel } from "discord.js";
import { ArgType, NativeFunction } from "../../structures";
declare const _default: NativeFunction<[{
    name: string;
    description: string;
    rest: false;
    required: true;
    type: ArgType.Channel;
    check: (i: BaseChannel) => i is BaseChannel & Record<"sendSoundboardSound", unknown>;
}, {
    name: string;
    description: string;
    rest: false;
    required: true;
    type: ArgType.SoundboardSound;
    pointer: number;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.Guild;
}], true, true>;
export default _default;
//# sourceMappingURL=sendSoundboardSound.d.ts.map