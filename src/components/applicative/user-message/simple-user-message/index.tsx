import UserAvatar from "@/components/applicative/user-avatar"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Message, MessageAvatar, MessageContent } from "@/components/ui/message"

type SimpleUserMessageProps = {
    message: string
}

const SimpleUserMessage = ({ message }: SimpleUserMessageProps) => {
    return (
        <Message align="end">
            <MessageAvatar>
                <UserAvatar />
            </MessageAvatar>
            <MessageContent>
                <Bubble>
                    <BubbleContent>{message}</BubbleContent>
                </Bubble>
            </MessageContent>
        </Message>
    )
}

export default SimpleUserMessage
