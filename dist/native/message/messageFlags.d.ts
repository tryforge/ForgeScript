import { ArgType, NativeFunction } from "../../structures";
declare const _default: NativeFunction<[{
    name: string;
    description: string;
    rest: false;
    type: ArgType.Channel;
    required: true;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.Message;
    pointer: number;
    required: true;
}, {
    name: string;
    description: string;
    type: ArgType.String;
    required: false;
    rest: false;
    default: string;
}], true, false>;
export default _default;
//# sourceMappingURL=messageFlags.d.ts.map