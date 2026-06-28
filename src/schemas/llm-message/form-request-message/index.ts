import BaseLlmMessageSchema from "@/schemas/llm-message/base-llm-message";
import LlmMessageTypeEnum from "@/enums/llm-message-type";
import FormRequestSchema from "@/schemas/form-request";
import { z } from "zod";

const FormRequestMessageSchema = BaseLlmMessageSchema.extend({
    type: z.literal(LlmMessageTypeEnum.FORM_REQUEST),
    form: FormRequestSchema
}).strict();

export default FormRequestMessageSchema;