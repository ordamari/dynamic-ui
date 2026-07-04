import UserConversationEntrySchema from "@/schemas/conversation-entry/user-conversation-entry";
import AssistantConversationEntrySchema from "@/schemas/conversation-entry/assistant-conversation-entry";

const ConversationEntrySchema = UserConversationEntrySchema.or(
    AssistantConversationEntrySchema,
);

export default ConversationEntrySchema;
