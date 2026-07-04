import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import FormRequestFieldType from "@/enums/form-request-field-type";
import type FormRequest from "@/types/form-request";
import type FormRequestField from "@/types/form-request-field";
import type FormSubmissionUserMessage from "@/types/form-submission-user-message";
import type FormValues from "@/types/form-values";
import { useChat } from "@/hooks/useChat";

function buildDefaultValues(fields: FormRequestField[]): FormValues {
    return Object.fromEntries(fields.map((field) => [field.fieldId, ""]));
}

function buildFormSchema(fields: FormRequestField[]) {
    const shape: Record<string, z.ZodString> = {};

    for (const field of fields) {
        if (field.type === FormRequestFieldType.NUMBER) {
            shape[field.fieldId] = z
                .string()
                .min(1, `${field.label} is required`)
                .refine((value) => !Number.isNaN(Number(value)), {
                    message: `${field.label} must be a number`,
                });
            continue;
        }

        shape[field.fieldId] = z.string().min(1, `${field.label} is required`);
    }

    return z.object(shape);
}

function toSubmissionFields(
    fields: FormRequestField[],
    values: FormValues,
): FormSubmissionUserMessage["fields"] {
    return fields.map((field) => {
        const value = values[field.fieldId];

        if (field.type === FormRequestFieldType.SELECT) {
            const option = field.options.find((item) => item.value === value);
            return {
                fieldId: field.fieldId,
                value,
                prettyValue: option?.label,
            };
        }

        return { fieldId: field.fieldId, value };
    });
}

function useFormSubmission(activeForm: FormRequest) {
    const { submitForm, isLoading, error } = useChat();
    const schema = buildFormSchema(activeForm.fields);

    const form = useForm<FormValues>({
        resolver: zodResolver(schema),
        defaultValues: buildDefaultValues(activeForm.fields),
    });

    const onSubmit = async (values: FormValues) => {
        await submitForm(
            activeForm.formId,
            toSubmissionFields(activeForm.fields, values),
        );
        form.reset();
    };

    return { form, onSubmit, isLoading, error };
}

export { useFormSubmission };
