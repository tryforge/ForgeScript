import { GatewayRequestChannelInfoField } from "discord.js";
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
    rest: false;
    type: ArgType.String;
    default: string;
}, {
    name: string;
    description: string;
    rest: true;
    required: true;
    type: ArgType.Enum;
    enum: typeof GatewayRequestChannelInfoField;
}], true, true>;
export default _default;
//# sourceMappingURL=requestChannelInfo.d.ts.map