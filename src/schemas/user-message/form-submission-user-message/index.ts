import { z } from "zod";
import BaseUserMessageSchema from "@/schemas/user-message/base-user-message";
import UserMessageType from "@/enums/user-message-type";
import FormSubmissionFieldSchema from "@/schemas/user-message/form-submission-user-message/form-submission-field";

const FormSubmissionUserMessageSchema = BaseUserMessageSchema.extend({
    type: z.literal(UserMessageType.FORM_SUBMISSION),
    formId: z.string(),
    fields: z.array(FormSubmissionFieldSchema),
})

export default FormSubmissionUserMessageSchema;