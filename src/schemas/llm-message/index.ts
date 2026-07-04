import SimpleLlmMessageSchema from "@/schemas/llm-message/simple-llm-message";
import RenderLlmMessageSchema from "@/schemas/llm-message/render-llm-message";
import FormRequestMessageSchema from "@/schemas/llm-message/form-request-message";
import WidgetLlmMessageSchema from "@/schemas/llm-message/widget-llm-message";

const LlmMessageSchema = SimpleLlmMessageSchema.or(RenderLlmMessageSchema)
    .or(FormRequestMessageSchema)
    .or(WidgetLlmMessageSchema);

export default LlmMessageSchema;