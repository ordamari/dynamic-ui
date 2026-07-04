import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import UserInputSchema from "@/schemas/user-input";
import type UserInput from "@/types/user-input";
import { useChat } from "@/hooks/useChat";

function useSimpleUserInput() {
    const { sendMessage, isLoading, error } = useChat();

    const form = useForm<UserInput>({
        resolver: zodResolver(UserInputSchema),
        defaultValues: { message: "" },
    });

    const onSubmit = async (data: UserInput) => {
        await sendMessage(data.message);
        form.reset();
    };

    return { form, onSubmit, isLoading, error };
}

export { useSimpleUserInput };
