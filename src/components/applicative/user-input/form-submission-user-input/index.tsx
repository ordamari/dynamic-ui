import { FieldGroup } from "@/components/ui/field"
import { Button } from "@/components/ui/button"

import type FormRequest from "@/types/form-request"
import FormField from "./form-field"
import { useFormSubmission } from "@/hooks/useFormSubmission"

type FormSubmissionUserInputProps = {
    form: FormRequest
}

const FormSubmissionUserInput = ({ form: activeForm }: FormSubmissionUserInputProps) => {
    const { form, onSubmit, isLoading, error } = useFormSubmission(activeForm)

    return (
        <form onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
                {activeForm.fields.map((field) => (
                    <FormField
                        key={field.fieldId}
                        field={field}
                        control={form.control}
                        disabled={isLoading}
                    />
                ))}
            </FieldGroup>
            {error && <p role="alert">{error}</p>}
            <Button type="submit" disabled={isLoading || activeForm.fields.length === 0}>
                {isLoading ? "Submitting…" : "Submit"}
            </Button>
        </form>
    )
}

export default FormSubmissionUserInput
