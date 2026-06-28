import {
    Field,
    FieldLabel,
    FieldError,
    FieldGroup,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import UserInputSchema from "@/schemas/user-input"
import type UserInputType from "@/types/user-input"
import { useChat } from "@/hooks/useChat"

const UserInput = () => {
    const { sendMessage, isLoading, error } = useChat()

    const form = useForm<UserInputType>({
        resolver: zodResolver(UserInputSchema),
        defaultValues: { message: "" },
    })

    const onSubmit = async (data: UserInputType) => {
        await sendMessage(data.message)
        form.reset()
    }

    return (
        <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
                <Controller
                    name="message"
                    control={form.control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="form-rhf-demo-title">
                                Message
                            </FieldLabel>
                            <Input
                                {...field}
                                id="form-rhf-demo-title"
                                aria-invalid={fieldState.invalid}
                                placeholder="Login button not working on mobile"
                                autoComplete="off"
                                disabled={isLoading}
                            />
                            {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                            )}
                        </Field>
                    )}
                />
            </FieldGroup>
            {error && <p role="alert">{error}</p>}
            <Button type="submit" disabled={isLoading}>
                {isLoading ? "Sending…" : "Send"}
            </Button>
        </form>
    )
}

export default UserInput;
