import type { BaseChannel } from "discord.js";
import { ArgType, NativeFunction } from "../../structures";
declare const _default: NativeFunction<[{
    name: string;
    description: string;
    rest: false;
    required: true;
    type: ArgType.Channel;
    check: (i: BaseChannel) => i is BaseChannel & Record<"messages", unknown>;
}, {
    name: string;
    description: string;
    rest: false;
    required: false;
    type: ArgType.User;
}], true, false>;
export default _default;
//# sourceMappingURL=lastMessageID.d.ts.map