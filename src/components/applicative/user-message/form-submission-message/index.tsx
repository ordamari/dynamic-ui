import UserAvatar from "@/components/applicative/user-avatar"
import { Bubble } from "@/components/ui/bubble"
import { Message, MessageAvatar, MessageContent } from "@/components/ui/message"
import type FormSubmissionUserMessage from "@/types/form-submission-user-message"
import UserFormSubmission from "../user-form-submission"
import WithForm from "../with-form"

type FormSubmissionMessageProps = {
    message: FormSubmissionUserMessage
}

const FormSubmissionMessage = ({ message }: FormSubmissionMessageProps) => {
    return (
        <Message align="end">
            <MessageAvatar>
                <UserAvatar />
            </MessageAvatar>
            <MessageContent>
                <Bubble>
                    <WithForm formId={message.formId}>
                        {(form) => (
                            <UserFormSubmission
                                formFields={form.fields}
                                userFields={message.fields}
                            />
                        )}
                    </WithForm>
                </Bubble>
            </MessageContent>
        </Message>
    )
}

export default FormSubmissionMessage
