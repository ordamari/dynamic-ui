import { z } from "zod";

const UserInput = z.object({
    message: z.string().min(1),
}).strict();

export default UserInput;

