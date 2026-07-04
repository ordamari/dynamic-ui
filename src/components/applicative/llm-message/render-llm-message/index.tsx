import AssistantAvatar from "@/components/applicative/assistant-avatar"
import HtmlRenderContent from "@/components/applicative/html-render-content"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Message, MessageAvatar, MessageContent } from "@/components/ui/message"

type RenderLlmMessageProps = {
    message: string
    html: string
}

const RenderLlmMessage = ({ message, html }: RenderLlmMessageProps) => {
    return (
        <Message>
            <MessageAvatar>
                <AssistantAvatar />
            </MessageAvatar>
            <MessageContent className="max-w-full">
                <Bubble variant="ghost" className="max-w-full">
                    <BubbleContent className="max-w-full">
                        {message && <p className="mb-2">{message}</p>}
                        <HtmlRenderContent html={html} />
                    </BubbleContent>
                </Bubble>
            </MessageContent>
        </Message>
    )
}

export default RenderLlmMessage
