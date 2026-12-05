import { ArgType, NativeFunction } from "../../structures";
declare const _default: NativeFunction<[{
    name: string;
    description: string;
    rest: false;
    type: ArgType.Guild;
    required: true;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.Member;
    pointer: number;
    required: true;
}, {
    name: string;
    description: string;
    type: ArgType.String;
    required: false;
    rest: false;
    default: string;
}, {
    name: string;
    description: string;
    type: ArgType.Boolean;
    rest: false;
}], true, false>;
export default _default;
//# sourceMappingURL=memberPerms.d.ts.map