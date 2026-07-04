import { z } from "zod";
import LlmMessageSchema from "@/schemas/llm-message";

const AssistantConversationEntrySchema = z
    .object({
        id: z.string(),
        role: z.literal("assistant"),
        message: LlmMessageSchema,
    })
    .strict();

export default AssistantConversationEntrySchema;
