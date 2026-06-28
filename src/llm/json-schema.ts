import FormRequestFieldType from "@/enums/form-request-field-type";
import LlmMessageType from "@/enums/llm-message-type";

const selectOptionSchema = {
    type: "object",
    properties: {
        label: { type: "string" },
        value: { type: "string" },
    },
    required: ["label", "value"],
    additionalProperties: false,
} as const;

/** OpenAI strict mode rejects oneOf/anyOf on array items — use a flat object with nullable options. */
const formFieldItemSchema = {
    type: "object",
    properties: {
        label: { type: "string" },
        fieldId: { type: "string" },
        type: {
            type: "number",
            enum: [
                FormRequestFieldType.TEXT,
                FormRequestFieldType.NUMBER,
                FormRequestFieldType.SELECT,
                FormRequestFieldType.DATE,
                FormRequestFieldType.DATE_RANGE,
                FormRequestFieldType.CHECKBOX,
            ],
        },
        options: {
            anyOf: [
                { type: "array", items: selectOptionSchema },
                { type: "null" },
            ],
        },
    },
    required: ["label", "fieldId", "type", "options"],
    additionalProperties: false,
} as const;

const formSchema = {
    type: "object",
    properties: {
        formId: { type: "string" },
        fields: {
            type: "array",
            items: formFieldItemSchema,
        },
    },
    required: ["formId", "fields"],
    additionalProperties: false,
} as const;

/** OpenAI structured outputs require a root object schema — Zod unions emit anyOf at the root. */
export const llmResponseJsonSchema: Record<string, unknown> = {
    type: "object",
    properties: {
        message: { type: "string" },
        type: {
            type: "number",
            enum: [LlmMessageType.SIMPLE, LlmMessageType.FORM_REQUEST],
        },
        form: {
            anyOf: [formSchema, { type: "null" }],
        },
    },
    required: ["message", "type", "form"],
    additionalProperties: false,
};
