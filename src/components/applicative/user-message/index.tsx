import type UserMessageType from "@/types/user-message"
import UserMessageTypeEnum from "@/enums/user-message-type"
import FormSubmissionMessage from "./form-submission-message"
import SimpleUserMessage from "./simple-user-message"

type UserMessageProps = {
    message: UserMessageType
}

const UserMessage = ({ message }: UserMessageProps) => {
    if (message.type === UserMessageTypeEnum.SIMPLE) {
        return <SimpleUserMessage message={message.message} />
    }

    if (message.type === UserMessageTypeEnum.FORM_SUBMISSION) {
        return <FormSubmissionMessage message={message} />
    }

    return null
}

export default UserMessage
