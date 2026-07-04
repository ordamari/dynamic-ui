import { z } from "zod";
import ChatMessageSchema from "@/schemas/conversation-entry/chat-message";

type ChatMessage = z.infer<typeof ChatMessageSchema>;

export type { ChatMessage as default };
