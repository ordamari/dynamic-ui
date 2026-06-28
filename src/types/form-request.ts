import { z } from "zod";
import FormRequestSchema from "@/schemas/form-request";

type FormRequest = z.infer<typeof FormRequestSchema>;

export type { FormRequest as default };