import type { ReactElement } from "react"
import LlmMessage from "@/components/applicative/llm-message"
import UserMessage from "@/components/applicative/user-message"
import type ConversationEntry from "@/types/conversation-entry"

type EntryMessageProps = {
    entry: ConversationEntry
}

const entryMessageRenderers = {
    user: (entry: Extract<ConversationEntry, { role: "user" }>): ReactElement => (
        <UserMessage message={entry.message} />
    ),
    assistant: (entry: Extract<ConversationEntry, { role: "assistant" }>): ReactElement => (
        <LlmMessage message={entry.message} />
    ),
}

const EntryMessage = ({ entry }: EntryMessageProps) => {
    if (entry.role === "user") {
        return entryMessageRenderers.user(entry)
    }

    return entryMessageRenderers.assistant(entry)
}

export default EntryMessage
