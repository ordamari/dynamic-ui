import UserInputSchema from "@/schemas/user-input";
import { z } from "zod";

type UserInput = z.infer<typeof UserInputSchema>;

export type { UserInput as default };