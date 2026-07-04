import {
    Field,
    FieldLabel,
    FieldError,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

import { Controller, useForm } from "react-hook-form"
import FormRequestFieldType from "@/enums/form-request-field-type"
import type FormRequestField from "@/types/form-request-field"
import type FormValues from "@/types/form-values"

type FormFieldProps = {
    field: FormRequestField
    control: ReturnType<typeof useForm<FormValues>>["control"]
    disabled: boolean
}

const FormField = ({ field, control, disabled }: FormFieldProps) => {
    const inputId = `form-field-${field.fieldId}`

    return (
        <Controller
            name={field.fieldId}
            control={control}
            render={({ field: formField, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={inputId}>{field.label}</FieldLabel>
                    {field.type === FormRequestFieldType.SELECT ? (
                        <Select
                            value={formField.value || undefined}
                            onValueChange={formField.onChange}
                            disabled={disabled}
                        >
                            <SelectTrigger
                                id={inputId}
                                aria-invalid={fieldState.invalid}
                                className="w-full"
                            >
                                <SelectValue placeholder="Select…" />
                            </SelectTrigger>
                            <SelectContent>
                                {field.options.map((option) => (
                                    <SelectItem key={option.value} value={option.value}>
                                        {option.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    ) : (
                        <Input
                            {...formField}
                            id={inputId}
                            type={field.type === FormRequestFieldType.NUMBER ? "number" : "text"}
                            aria-invalid={fieldState.invalid}
                            autoComplete="off"
                            disabled={disabled}
                        />
                    )}
                    {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                    )}
                </Field>
            )}
        />
    )
}

export default FormField
