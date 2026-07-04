import LlmMessageSchema from "@/schemas/llm-message";
import UserMessageSchema from "@/schemas/user-message";

const ChatMessageSchema = LlmMessageSchema.or(UserMessageSchema);

export default ChatMessageSchema;
