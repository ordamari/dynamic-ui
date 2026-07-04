import { z } from "zod";
import UserMessageSchema from "@/schemas/user-message";

const UserConversationEntrySchema = z
    .object({
        id: z.string(),
        role: z.literal("user"),
        message: UserMessageSchema,
    })
    .strict();

export default UserConversationEntrySchema;
