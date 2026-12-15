import type { BaseChannel } from "discord.js";
import { ArgType, NativeFunction } from "../../structures";
declare const _default: NativeFunction<[{
    name: string;
    description: string;
    rest: false;
    required: true;
    type: ArgType.Channel;
    check: (i: BaseChannel) => i is import("discord.js").VoiceBasedChannel;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.Number;
    required: true;
}, {
    name: string;
    description: string;
    rest: false;
    required: false;
    type: ArgType.String;
}], true, true>;
export default _default;
//# sourceMappingURL=setVoiceUserLimit.d.ts.map