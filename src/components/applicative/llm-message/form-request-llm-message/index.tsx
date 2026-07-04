import AssistantAvatar from "@/components/applicative/assistant-avatar"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Message, MessageAvatar, MessageContent } from "@/components/ui/message"

type FormRequestLlmMessageProps = {
    message: string
}

const FormRequestLlmMessage = ({ message }: FormRequestLlmMessageProps) => {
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

export default FormRequestLlmMessage
