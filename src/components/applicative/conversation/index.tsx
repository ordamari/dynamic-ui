import { useEffect, useRef } from "react"
import ScrollPanel from "@/components/layout/scroll-panel"
import { useChat } from "@/hooks/useChat"
import EmptyState from "./empty-state"
import EntryMessage from "./entry-message"
import LoadingIndicator from "./loading-indicator"

const Conversation = () => {
    const { entries, isLoading } = useChat()
    const bottomRef = useRef<HTMLDivElement>(null)

    const isEmpty = entries.length === 0

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" })
    }, [entries, isLoading])

    return (
        <ScrollPanel>
            {isEmpty && <EmptyState />}
            {entries.map((entry) => (
                <EntryMessage key={entry.id} entry={entry} />
            ))}
            {isLoading && <LoadingIndicator />}
            <div ref={bottomRef} aria-hidden />
        </ScrollPanel>
    )
}

export default Conversation
