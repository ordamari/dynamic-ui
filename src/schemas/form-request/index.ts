import { z } from "zod";
import FormRequestFieldSchema from "@/schemas/form-request-field";

const FormRequestSchema = z.object({
    fields: z.array(FormRequestFieldSchema),
}).strict();

export default FormRequestSchema;