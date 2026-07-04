import OpenAI from "openai";
import LlmMessageSchema from "@/schemas/llm-message";
import type LlmMessage from "@/types/llm-message";
import type ConversationEntry from "@/types/conversation-entry";
import { llmResponseJsonSchema } from "@/llm/json-schema";
import { serializeHistory } from "@/llm/serialize-history";
import { getSystemPrompt } from "@/llm/system-prompt";

function getOpenAIClient() {
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
    if (!apiKey) {
        throw new Error("VITE_OPENAI_API_KEY is not set");
    }

    return new OpenAI({
        apiKey,
        dangerouslyAllowBrowser: true,
    });
}

function normalizeLlmResponse(raw: Record<string, unknown>): Record<string, unknown> {
    if (raw.form === null) {
        delete raw.form;
    }

    if (raw.html === null) {
        delete raw.html;
    }

    if (raw.contentType === null) {
        delete raw.contentType;
    }

    if (raw.data === null) {
        delete raw.data;
    }

    if (!raw.form || typeof raw.form !== "object" || !("fields" in raw.form)) {
        return raw;
    }

    const form = raw.form as { fields: unknown[] };
    if (!Array.isArray(form.fields)) {
        return raw;
    }

    form.fields = form.fields.map((field) => {
        if (
            field &&
            typeof field === "object" &&
            "options" in field &&
            (field as { options: unknown }).options === null
        ) {
            const { options: _options, ...rest } = field as {
                options: null;
                [key: string]: unknown;
            };
            return rest;
        }
        return field;
    });

    return raw;
}

export async function sendChat(entries: ConversationEntry[]): Promise<LlmMessage> {
    const openai = getOpenAIClient();
    const model = import.meta.env.VITE_OPENAI_MODEL ?? "gpt-4o-mini";

    const completion = await openai.chat.completions.create({
        model,
        messages: [
            { role: "system", content: getSystemPrompt() },
            ...serializeHistory(entries),
        ],
        response_format: {
            type: "json_schema",
            json_schema: {
                name: "LlmMessage",
                strict: true,
                schema: llmResponseJsonSchema,
            },
        },
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
        throw new Error("OpenAI returned an empty response");
    }

    const raw = normalizeLlmResponse(JSON.parse(content) as Record<string, unknown>);
    return LlmMessageSchema.parse(raw);
}
