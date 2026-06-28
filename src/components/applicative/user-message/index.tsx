import {
    Message,
    MessageAvatar,
    MessageContent,
} from "@/components/ui/message";
import { Avatar,  AvatarFallback } from "@/components/ui/avatar";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import UserFormSubmission from "./user-form-submission";

import type UserMessageType from "@/types/user-message";
import UserMessageTypeEnum from "@/enums/user-message-type";
import WithForm from "./with-form";

type UserMessageProps = {
    message: UserMessageType;
}

const UserMessage = ({ message }: UserMessageProps) => {
    return (
        <Message align="end">
            <MessageAvatar>
                <Avatar>
                    <AvatarFallback>USER</AvatarFallback>
                </Avatar>
            </MessageAvatar>
            <MessageContent>
                <Bubble>
                    {
                        message.type === UserMessageTypeEnum.FORM_SUBMISSION && (
                            <WithForm formId={message.formId}>
                                {
                                    (form)=>{
                                        return <UserFormSubmission formFields={form.fields} userFields={message.fields} />
                                    }
                                }
                            </WithForm>
                        )
                    }
                    {
                        message.type === UserMessageTypeEnum.SIMPLE && (
                        <BubbleContent>{message.message}</BubbleContent>
                        )
                    }
                </Bubble>
            </MessageContent>
        </Message>
    )
}

export default UserMessage;