import { MessageSearchSortMode } from "discord.js";
import { ArgType, NativeFunction } from "../../structures";
import { SortType } from "../array/arraySort";
declare const _default: NativeFunction<[{
    name: string;
    description: string;
    rest: false;
    required: true;
    type: ArgType.Guild;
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
    enum: typeof MessageSearchSortMode;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.Enum;
    enum: typeof SortType;
    default: SortType;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.String;
    default: string;
}], true, true>;
export default _default;
//# sourceMappingURL=searchMessages.d.ts.map