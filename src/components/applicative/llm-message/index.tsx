import type LlmMessageType from "@/types/llm-message"
import LlmMessageTypeEnum from "@/enums/llm-message-type"
import FormRequestLlmMessage from "./form-request-llm-message"
import RenderLlmMessage from "./render-llm-message"
import SimpleLlmMessage from "./simple-llm-message"
import WidgetLlmMessage from "./widget-llm-message"

type LlmMessageProps = {
    message: LlmMessageType
}

const LlmMessage = ({ message }: LlmMessageProps) => {
    if (message.type === LlmMessageTypeEnum.SIMPLE) {
        return <SimpleLlmMessage message={message.message} />
    }

    if (message.type === LlmMessageTypeEnum.RENDER) {
        return <RenderLlmMessage message={message.message} html={message.html} />
    }

    if (message.type === LlmMessageTypeEnum.FORM_REQUEST) {
        return <FormRequestLlmMessage message={message.message} />
    }

    if (message.type === LlmMessageTypeEnum.WIDGET) {
        return (
            <WidgetLlmMessage
                message={message.message}
                contentType={message.contentType}
                data={message.data}
            />
        )
    }

    return null
}

export default LlmMessage
