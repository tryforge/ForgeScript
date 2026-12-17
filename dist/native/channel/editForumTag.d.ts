import type { BaseChannel, ThreadOnlyChannel } from "discord.js";
import { ArgType, NativeFunction } from "../../structures";
declare const _default: NativeFunction<[{
    name: string;
    description: string;
    rest: false;
    required: true;
    type: ArgType.Channel;
    check: (i: BaseChannel) => i is ThreadOnlyChannel;
}, {
    name: string;
    description: string;
    rest: false;
    required: true;
    type: ArgType.ForumTag;
    pointer: number;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.String;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.String;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.Boolean;
}], true, true>;
export default _default;
//# sourceMappingURL=editForumTag.d.ts.map