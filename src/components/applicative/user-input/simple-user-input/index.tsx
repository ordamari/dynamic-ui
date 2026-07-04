import {
    Field,
    FieldLabel,
    FieldError,
    FieldGroup,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

import { Controller } from "react-hook-form"
import { useSimpleUserInput } from "@/hooks/useSimpleUserInput"

const SimpleUserInput = () => {
    const { form, onSubmit, isLoading, error } = useSimpleUserInput()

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

export default SimpleUserInput;
