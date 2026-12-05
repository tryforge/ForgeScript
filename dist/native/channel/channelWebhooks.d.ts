import { BaseChannel } from "discord.js";
import { ArgType, NativeFunction } from "../../structures";
import { WebhookProperty } from "../../properties/webhook";
declare const _default: NativeFunction<[{
    name: string;
    description: string;
    rest: false;
    type: ArgType.Channel;
    required: true;
    check: (i: BaseChannel) => i is BaseChannel & Record<"fetchWebhooks", unknown>;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.Enum;
    enum: typeof WebhookProperty;
}, {
    name: string;
    description: string;
    rest: false;
    type: ArgType.String;
    default: string;
}], true, false>;
export default _default;
//# sourceMappingURL=channelWebhooks.d.ts.map