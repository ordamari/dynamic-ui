import { z } from "zod";
import ConversationEntrySchema from "@/schemas/conversation-entry";

type ConversationEntry = z.infer<typeof ConversationEntrySchema>;

export type { ConversationEntry as default };
