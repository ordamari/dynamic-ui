import SimpleLlmMessageSchema from "@/schemas/llm-message/simple-llm-message";
import FormRequestMessageSchema from "@/schemas/llm-message/form-request-message";

const LlmMessageSchema = SimpleLlmMessageSchema.or(FormRequestMessageSchema);

export default LlmMessageSchema;