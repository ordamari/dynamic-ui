import { z } from "zod";
import FormSubmissionUserMessageSchema from "@/schemas/user-message/form-submission-user-message";

type FormSubmissionUserMessage = z.infer<typeof FormSubmissionUserMessageSchema>;

export type { FormSubmissionUserMessage as default };