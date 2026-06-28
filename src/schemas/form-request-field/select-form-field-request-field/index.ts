import { z } from "zod";
import FormRequestFieldBaseSchema from "@/schemas/form-request-field/regular-form-request-field";
import FormRequestFieldType from "@/enums/form-request-field-type";
import SelectFormFieldOptionSchema from "@/schemas/form-request-field/select-form-field-request-field/select-form-field-option";

const SelectFormRequestFieldSchema = FormRequestFieldBaseSchema.extend({
    options: z.array(SelectFormFieldOptionSchema),
    type: z.literal(FormRequestFieldType.SELECT)
}).strict();

export default SelectFormRequestFieldSchema;