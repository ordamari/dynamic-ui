import { z } from "zod";
import LlmMessageSchema from "@/schemas/llm-message";

type LlmMessage = z.infer<typeof LlmMessageSchema>;

export type { LlmMessage as default } ;