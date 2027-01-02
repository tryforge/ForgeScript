import type { BaseChannel } from "discord.js";
import { ArgType, NativeFunction } from "../../structures";
declare const _default: NativeFunction<[{
    name: string;
    description: string;
    required: true;
    rest: false;
    type: ArgType.Channel;
    check: (i: BaseChannel) => i is import("discord.js").VoiceBasedChannel;
}, {
    name: string;
    description: string;
    rest: false;
    required: false;
    type: ArgType.String;
    default: string;
}], true, false>;
export default _default;
//# sourceMappingURL=channelVoiceMemberIDs.d.ts.map