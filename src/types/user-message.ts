import { z } from "zod";
import UserMessageSchema from "@/schemas/user-message";

type UserMessage = z.infer<typeof UserMessageSchema>;

export type { UserMessage as default };