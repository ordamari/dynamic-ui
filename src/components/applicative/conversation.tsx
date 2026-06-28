import UserMessage from "./user-message";
import LlmMessage from "./llm-message";
import UserMessageTypeEnum from "@/enums/user-message-type";
import LlmMessageTypeEnum from "@/enums/llm-message-type";

const Conversation = () => {

    const simpleUserMessage = {
        type: UserMessageTypeEnum.SIMPLE,
        message: "Deploying to prod real quick.",
    }

    const formSubmissionUserMessage = {
        type: UserMessageTypeEnum.FORM_SUBMISSION,
        formId: "123",
        fields: [
                {
                    value: "John Doe",
                    fieldId: "123",
                },
                {
                    value: "john.doe@example.com",
                    fieldId: "124",
                },
                {
                    value: "+1234567890",
                    fieldId: "125",
                }
        ]
    }

    const simpleLlmMessage = {
        type: LlmMessageTypeEnum.SIMPLE,
        message: "It's 4:55 PM. On a Friday.",
    }

    return (
        <div>
            <UserMessage message={simpleUserMessage} />
            <LlmMessage message={simpleLlmMessage} />
            <UserMessage message={formSubmissionUserMessage} />
        </div>
    )
}


export default Conversation;