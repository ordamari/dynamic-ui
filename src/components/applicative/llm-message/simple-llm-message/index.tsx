import AssistantAvatar from "@/components/applicative/assistant-avatar"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Message, MessageAvatar, MessageContent } from "@/components/ui/message"

type SimpleLlmMessageProps = {
    message: string
}

const SimpleLlmMessage = ({ message }: SimpleLlmMessageProps) => {
    return (
        <Message>
            <MessageAvatar>
                <AssistantAvatar />
            </MessageAvatar>
            <MessageContent>
                <Bubble variant="muted">
                    <BubbleContent>{message}</BubbleContent>
                </Bubble>
            </MessageContent>
        </Message>
    )
}

export default SimpleLlmMessage
