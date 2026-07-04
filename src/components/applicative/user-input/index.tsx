import ComposerFooter from "@/components/layout/composer-footer"
import { useChat } from "@/hooks/useChat"
import SimpleUserInput from "./simple-user-input"
import FormSubmissionUserInput from "./form-submission-user-input"

const UserInput = () => {
    const { activeForm } = useChat()

    return (
        <ComposerFooter>
            {activeForm ? (
                <FormSubmissionUserInput key={activeForm.formId} form={activeForm} />
            ) : (
                <SimpleUserInput />
            )}
        </ComposerFooter>
    )
}

export default UserInput
