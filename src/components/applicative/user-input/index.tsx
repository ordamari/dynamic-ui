import { useChat } from "@/hooks/useChat"
import SimpleUserInput from "./simple-user-input"
import FormSubmissionUserInput from "./form-submission-user-input"

const UserInput = () => {
    const { activeForm } = useChat()

    return activeForm ? (
        <FormSubmissionUserInput key={activeForm.formId} form={activeForm} />
    ) : (
        <SimpleUserInput />
    )
}

export default UserInput
