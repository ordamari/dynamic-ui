import AssistantAvatar from "@/components/applicative/assistant-avatar"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Message, MessageAvatar, MessageContent } from "@/components/ui/message"

const LoadingIndicator = () => {
    return (
        <Message>
            <MessageAvatar>
                <AssistantAvatar />
            </MessageAvatar>
            <MessageContent>
                <Bubble variant="muted">
                    <BubbleContent className="flex items-center gap-1 px-4 py-3">
                        <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]" />
                        <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]" />
                        <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground" />
                    </BubbleContent>
                </Bubble>
            </MessageContent>
        </Message>
    )
}

export default LoadingIndicator
