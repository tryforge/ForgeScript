import { ArgType, NativeFunction } from "../../structures";
import { AutomodRuleActionProperty } from "../../properties/automodRule";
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
    required: true;
    type: ArgType.AutomodRule;
    pointer: number;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.Enum;
    enum: typeof AutomodRuleActionProperty;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.String;
    default: string;
}], true, true>;
export default _default;
//# sourceMappingURL=getAutomodRuleActions.d.ts.map