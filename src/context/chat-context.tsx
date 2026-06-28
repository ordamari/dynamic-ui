import {
    createContext,
    useCallback,
    useContext,
    useMemo,
    useState,
    type ReactNode,
} from "react";
import { sendChat } from "@/llm/client";
import LlmMessageType from "@/enums/llm-message-type";
import UserMessageType from "@/enums/user-message-type";
import type FormRequest from "@/types/form-request";
import type { ConversationEntry } from "@/types/conversation-entry";
import type FormSubmissionUserMessage from "@/types/form-submission-user-message";
import type LlmMessage from "@/types/llm-message";

type ChatContextValue = {
    entries: ConversationEntry[];
    forms: Record<string, FormRequest>;
    activeForm: FormRequest | null;
    isLoading: boolean;
    error: string | null;
    sendMessage: (text: string) => Promise<void>;
    submitForm: (
        formId: string,
        fields: FormSubmissionUserMessage["fields"],
    ) => Promise<void>;
};

const ChatContext = createContext<ChatContextValue | null>(null);

function createEntryId() {
    return crypto.randomUUID();
}

export function ChatProvider({ children }: { children: ReactNode }) {
    const [entries, setEntries] = useState<ConversationEntry[]>([]);
    const [forms, setForms] = useState<Record<string, FormRequest>>({});
    const [activeForm, setActiveForm] = useState<FormRequest | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleLlmResponse = useCallback((message: LlmMessage) => {
        if (message.type === LlmMessageType.FORM_REQUEST) {
            setForms((prev) => ({
                ...prev,
                [message.form.formId]: message.form,
            }));
            setActiveForm(message.form);
        }
    }, []);

    const sendMessage = useCallback(
        async (text: string) => {
            const trimmed = text.trim();
            if (!trimmed || isLoading) {
                return;
            }

            const userEntry: ConversationEntry = {
                id: createEntryId(),
                role: "user",
                message: { type: UserMessageType.SIMPLE, message: trimmed },
            };

            const nextEntries = [...entries, userEntry];
            setEntries(nextEntries);
            setIsLoading(true);
            setError(null);

            try {
                const llmMessage = await sendChat(nextEntries);
                setEntries((prev) => [
                    ...prev,
                    { id: createEntryId(), role: "assistant", message: llmMessage },
                ]);
                handleLlmResponse(llmMessage);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Something went wrong");
            } finally {
                setIsLoading(false);
            }
        },
        [entries, handleLlmResponse, isLoading],
    );

    const submitForm = useCallback(
        async (
            formId: string,
            fields: FormSubmissionUserMessage["fields"],
        ) => {
            if (isLoading) {
                return;
            }

            const userEntry: ConversationEntry = {
                id: createEntryId(),
                role: "user",
                message: {
                    type: UserMessageType.FORM_SUBMISSION,
                    formId,
                    fields,
                },
            };

            const nextEntries = [...entries, userEntry];
            setEntries(nextEntries);
            setActiveForm(null);
            setIsLoading(true);
            setError(null);

            try {
                const llmMessage = await sendChat(nextEntries);
                setEntries((prev) => [
                    ...prev,
                    { id: createEntryId(), role: "assistant", message: llmMessage },
                ]);
                handleLlmResponse(llmMessage);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Something went wrong");
            } finally {
                setIsLoading(false);
            }
        },
        [entries, handleLlmResponse, isLoading],
    );

    const value = useMemo(
        () => ({
            entries,
            forms,
            activeForm,
            isLoading,
            error,
            sendMessage,
            submitForm,
        }),
        [entries, forms, activeForm, isLoading, error, sendMessage, submitForm],
    );

    return (
        <ChatContext.Provider value={value}>{children}</ChatContext.Provider>
    );
}

export function useChat() {
    const context = useContext(ChatContext);
    if (!context) {
        throw new Error("useChat must be used within a ChatProvider");
    }
    return context;
}
