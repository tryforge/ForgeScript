import { ArgType, NativeFunction } from "../../structures";
import { RoleProperty } from "../../properties/role";
import { SearchMethodType } from "./findChannels";
declare const _default: NativeFunction<[{
    name: string;
    description: string;
    type: ArgType.Guild;
    rest: false;
    required: true;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.String;
    required: true;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.Number;
    default: number;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.Enum;
    enum: typeof RoleProperty;
    default: RoleProperty;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.String;
    default: string;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.Enum;
    enum: typeof SearchMethodType;
}], true, true>;
export default _default;
//# sourceMappingURL=findRoles.d.ts.map