import { VoiceChannelProperty } from "../../properties/voiceChannel";
import { ArgType, NativeFunction } from "../../structures";
declare const _default: NativeFunction<[{
    name: string;
    description: string;
    rest: false;
    type: ArgType.Enum;
    enum: typeof VoiceChannelProperty;
    required: true;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.String;
    default: string;
}], true, true>;
export default _default;
//# sourceMappingURL=voiceChannels.d.ts.map