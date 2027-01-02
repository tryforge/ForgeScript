import type { BaseChannel } from "discord.js";
import { ArgType, NativeFunction } from "../../structures";
declare const _default: NativeFunction<[{
    name: string;
    description: string;
    rest: false;
    required: true;
    type: ArgType.Channel;
    check: (i: BaseChannel) => i is import("discord.js").VoiceBasedChannel;
}], true, false>;
export default _default;
//# sourceMappingURL=channelVoiceRegion.d.ts.map