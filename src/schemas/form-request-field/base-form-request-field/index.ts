import { z } from "zod";

const BaseFormRequestFieldSchema = z.object({
    label: z.string(),
    fieldId: z.string(),
}).strict();


export default BaseFormRequestFieldSchema;