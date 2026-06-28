import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Message, MessageAvatar, MessageContent } from "@/components/ui/message";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import type LlmMessageType from "@/types/llm-message";

type LlmMessageProps = {
    message: LlmMessageType;
}

const LlmMessage = ({ message }: LlmMessageProps) => {
    return (
        <Message>
        <MessageAvatar>
          <Avatar>
            <AvatarFallback>LLM</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <Bubble variant="muted">
            <BubbleContent>{message.message}</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    )
}

export default LlmMessage;