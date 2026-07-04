import { FieldGroup } from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import type FormRequest from "@/types/form-request"
import { useFormSubmission } from "@/hooks/useFormSubmission"
import InputError from "../input-error"
import FormField from "./form-field"

type FormSubmissionUserInputProps = {
    form: FormRequest
}

const FormSubmissionUserInput = ({ form: activeForm }: FormSubmissionUserInputProps) => {
    const { form, onSubmit, isLoading, error } = useFormSubmission(activeForm)

    return (
        <div className="rounded-2xl border bg-muted/40 p-4 shadow-sm">
            <p className="mb-4 text-sm font-medium">Please fill out the form</p>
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
                {error && <InputError message={error} />}
                <Button
                    type="submit"
                    className="mt-4 w-full sm:w-auto"
                    disabled={isLoading || activeForm.fields.length === 0}
                >
                    {isLoading ? "Submitting…" : "Submit"}
                </Button>
            </form>
        </div>
    )
}

export default FormSubmissionUserInput
