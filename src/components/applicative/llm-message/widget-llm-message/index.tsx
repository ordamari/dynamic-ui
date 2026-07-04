import AssistantAvatar from "@/components/applicative/assistant-avatar"
import DynamicDataRenderer from "@/components/applicative/dynamic-data-renderer"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Message, MessageAvatar, MessageContent } from "@/components/ui/message"

type WidgetLlmMessageProps = {
    message: string
    contentType: string
    data: string
}

const WidgetLlmMessage = ({ message, contentType, data }: WidgetLlmMessageProps) => {
    return (
        <Message>
            <MessageAvatar>
                <AssistantAvatar />
            </MessageAvatar>
            <MessageContent className="max-w-full">
                <Bubble variant="ghost" className="max-w-full">
                    <BubbleContent className="max-w-full">
                        {message && <p className="mb-2">{message}</p>}
                        <DynamicDataRenderer contentType={contentType} data={data} />
                    </BubbleContent>
                </Bubble>
            </MessageContent>
        </Message>
    )
}

export default WidgetLlmMessage
