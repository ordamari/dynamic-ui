import AssistantAvatar from "@/components/applicative/assistant-avatar"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Message, MessageAvatar, MessageContent } from "@/components/ui/message"
import type LlmMessageType from "@/types/llm-message"

type LlmMessageProps = {
    message: LlmMessageType
}

const LlmMessage = ({ message }: LlmMessageProps) => {
    return (
        <Message>
            <MessageAvatar>
                <AssistantAvatar />
            </MessageAvatar>
            <MessageContent>
                <Bubble variant="muted">
                    <BubbleContent>{message.message}</BubbleContent>
                </Bubble>
            </MessageContent>
        </Message>
    )
}

export default LlmMessage
