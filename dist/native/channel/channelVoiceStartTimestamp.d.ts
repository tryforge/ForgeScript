import { type BaseChannel } from "discord.js";
import { ArgType, NativeFunction } from "../../structures";
declare const _default: NativeFunction<[{
    name: string;
    description: string;
    rest: false;
    required: true;
    type: ArgType.Channel;
    check: (i: BaseChannel) => boolean;
}], true, false>;
export default _default;
//# sourceMappingURL=channelVoiceStartTimestamp.d.ts.map