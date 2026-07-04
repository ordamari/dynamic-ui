import { z } from "zod";

const UserInputSchema = z
    .object({
        message: z.string().min(1),
    })
    .strict();

export default UserInputSchema;
