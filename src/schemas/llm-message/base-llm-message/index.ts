import { z } from "zod";

const BaseLlmMessageSchema = z
    .object({
        message: z.string(),
    })
    .strict();

export default BaseLlmMessageSchema;
