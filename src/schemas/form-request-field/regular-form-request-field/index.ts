import { z } from "zod";
import BaseFormRequestFieldSchema from "@/schemas/form-request-field/base-form-request-field";
import FormRequestFieldType from "@/enums/form-request-field-type";

const RegularFormRequestFieldBaseSchema = BaseFormRequestFieldSchema.extend({
    type: z.literal(FormRequestFieldType.TEXT)
        .or(z.literal(FormRequestFieldType.NUMBER)),
})

export default RegularFormRequestFieldBaseSchema;