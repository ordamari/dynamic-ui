import BaseLlmMessageSchema from "@/schemas/llm-message/base-llm-message";
import LlmMessageTypeEnum from "@/enums/llm-message-type";
import { z } from "zod";

const SimpleLlmMessageSchema = BaseLlmMessageSchema.extend({
    type: z.literal(LlmMessageTypeEnum.SIMPLE),
});

export default SimpleLlmMessageSchema;