import { z } from "zod";

const FormSubmissionFieldSchema = z.object({
    prettyValue: z.string().optional(),
    value: z.string(),
    fieldId: z.string(),
}).strict();

export default FormSubmissionFieldSchema;