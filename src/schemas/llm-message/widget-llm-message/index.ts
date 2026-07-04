import BaseLlmMessageSchema from "@/schemas/llm-message/base-llm-message";
import LlmMessageTypeEnum from "@/enums/llm-message-type";
import { z } from "zod";

const WidgetLlmMessageSchema = BaseLlmMessageSchema.extend({
    type: z.literal(LlmMessageTypeEnum.WIDGET),
    contentType: z.string().min(1),
    data: z.string().min(1),
}).strict();

export default WidgetLlmMessageSchema;
