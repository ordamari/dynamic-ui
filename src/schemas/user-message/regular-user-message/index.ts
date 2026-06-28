import UserMessageType from "@/enums/user-message-type";
import BaseUserMessageSchema from "@/schemas/user-message/base-user-message";
import { z } from "zod";

const RegularUserMessageSchema = BaseUserMessageSchema.extend({
    type: z.literal(UserMessageType.SIMPLE),
    message: z.string().min(1),
})

export default RegularUserMessageSchema;