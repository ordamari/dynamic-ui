import { z } from "zod";

const SelectFormFieldOptionSchema = z.object({
    label: z.string(),
    value: z.string(),
}).strict();

export default SelectFormFieldOptionSchema;