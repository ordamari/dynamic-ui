import type { ChatCompletionMessageParam } from "openai/resources/chat/completions";
import type ConversationEntry from "@/types/conversation-entry";
import UserMessageType from "@/enums/user-message-type";
import LlmMessageType from "@/enums/llm-message-type";

function serializeFormSubmission(
    formId: string,
    fields: { fieldId: string; value: string; prettyValue?: string }[],
): string {
    const pairs = fields
        .map((f) => `${f.fieldId}=${f.prettyValue ?? f.value}`)
        .join(", ");
    return `[Form submission formId=${formId}] ${pairs}`;
}

export function serializeHistory(
    entries: ConversationEntry[],
): ChatCompletionMessageParam[] {
    return entries.map((entry) => {
        const { message, role } = entry;

        if (role === "user" && message.type === UserMessageType.SIMPLE) {
            return { role: "user", content: message.message };
        }

        if (role === "user" && message.type === UserMessageType.FORM_SUBMISSION) {
            return {
                role: "user",
                content: serializeFormSubmission(message.formId, message.fields),
            };
        }

        if (role === "assistant" && message.type === LlmMessageType.SIMPLE) {
            return { role: "assistant", content: message.message };
        }

        if (role === "assistant" && message.type === LlmMessageType.FORM_REQUEST) {
            const fieldSummary = message.form.fields
                .map((f) => `${f.fieldId}:${f.label}`)
                .join(", ");
            return {
                role: "assistant",
                content: `${message.message}\n[Form formId=${message.form.formId} fields: ${fieldSummary}]`,
            };
        }

        if (role === "assistant" && message.type === LlmMessageType.RENDER) {
            const htmlPreview =
                message.html.length > 200
                    ? `${message.html.slice(0, 200)}…`
                    : message.html;
            return {
                role: "assistant",
                content: `${message.message}\n[Rendered HTML: ${htmlPreview}]`,
            };
        }

        if (role === "assistant" && message.type === LlmMessageType.WIDGET) {
            return {
                role: "assistant",
                content: `${message.message}\n[Widget contentType=${message.contentType} data=${message.data}]`,
            };
        }

        return { role, content: JSON.stringify(message) };
    });
}
