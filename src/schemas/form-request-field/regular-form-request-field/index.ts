import { z } from "zod";
import BaseFormRequestFieldSchema from "@/schemas/form-request-field/base-form-request-field";
import FormRequestFieldType from "@/enums/form-request-field-type";

const RegularFormRequestFieldBaseSchema = BaseFormRequestFieldSchema.extend({
    type: z.literal(FormRequestFieldType.TEXT)
    .or(z.literal(FormRequestFieldType.NUMBER))
    .or(z.literal(FormRequestFieldType.DATE))
    .or(z.literal(FormRequestFieldType.DATE_RANGE))
    .or(z.literal(FormRequestFieldType.CHECKBOX)),
})

export default RegularFormRequestFieldBaseSchema;