import { type BaseChannel } from "discord.js";
import { ArgType, NativeFunction } from "../../structures";
declare const _default: NativeFunction<[{
    name: string;
    description: string;
    rest: false;
    required: true;
    type: ArgType.Channel;
    check: (i: BaseChannel) => i is BaseChannel & Record<"edit", unknown>;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.Boolean;
    default: boolean;
}], true, true>;
export default _default;
//# sourceMappingURL=setChannelSpoiler.d.ts.map