import RegularFormRequestFieldBaseSchema from "@/schemas/form-request-field/regular-form-request-field";
import SelectFormRequestFieldSchema from "@/schemas/form-request-field/select-form-field-request-field";

const FormRequestFieldSchema = RegularFormRequestFieldBaseSchema.or(SelectFormRequestFieldSchema);


export default FormRequestFieldSchema;