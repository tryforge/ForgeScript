import type { BaseChannel } from "discord.js";
import { ArgType, NativeFunction } from "../../structures";
declare const _default: NativeFunction<[{
    name: string;
    description: string;
    rest: false;
    required: true;
    type: ArgType.Guild;
}, {
    name: string;
    description: string;
    pointer: number;
    rest: false;
    required: true;
    type: ArgType.Channel;
    check: (i: BaseChannel) => i is import("discord.js").AnyThreadChannel;
}, {
    name: string;
    description: string;
    pointer: number;
    rest: false;
    required: true;
    type: ArgType.Member;
}], true, true>;
export default _default;
//# sourceMappingURL=removeThreadMember.d.ts.map