import { ThumbnailSize } from "discord.js";
import { ArgType, NativeFunction } from "../../structures";
declare const _default: NativeFunction<[{
    name: string;
    description: string;
    rest: false;
    required: true;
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
    type: ArgType.Enum;
    enum: typeof ThumbnailSize;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.Boolean;
}], true, true>;
export default _default;
//# sourceMappingURL=addThumbnail.d.ts.map