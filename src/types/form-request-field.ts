import { z } from "zod";
import FormRequestFieldSchema from "@/schemas/form-request-field";

type FormRequestField = z.infer<typeof FormRequestFieldSchema>;

export type { FormRequestField as default };