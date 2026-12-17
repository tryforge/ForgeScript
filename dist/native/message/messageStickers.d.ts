import type { BaseChannel } from "discord.js";
import { ArgType, NativeFunction } from "../../structures";
export declare enum StickerReturnType {
    id = "id",
    url = "url"
}
declare const _default: NativeFunction<[{
    name: string;
    description: string;
    rest: false;
    required: true;
    type: ArgType.Channel;
    check: (i: BaseChannel) => i is import("discord.js").DMChannel | import("discord.js").PartialGroupDMChannel | import("discord.js").NewsChannel | import("discord.js").StageChannel | import("discord.js").TextChannel | import("discord.js").PublicThreadChannel<boolean> | import("discord.js").PrivateThreadChannel | import("discord.js").VoiceChannel;
}, {
    name: string;
    pointer: number;
    description: string;
    rest: false;
    required: true;
    type: ArgType.Message;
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
    enum: typeof StickerReturnType;
    default: StickerReturnType;
}], true, false>;
export default _default;
//# sourceMappingURL=messageStickers.d.ts.map