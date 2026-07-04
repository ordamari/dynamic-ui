import { MessageSquare } from "lucide-react"

const EmptyState = () => {
    return (
        <div className="flex flex-col items-center justify-center py-20 text-center text-muted-foreground">
            <MessageSquare className="mb-3 size-10 opacity-40" />
            <p className="text-sm font-medium text-foreground">
                Start a conversation
            </p>
            <p className="mt-1 max-w-xs text-xs">
                Send a message below and the assistant will respond.
            </p>
        </div>
    )
}

export default EmptyState
