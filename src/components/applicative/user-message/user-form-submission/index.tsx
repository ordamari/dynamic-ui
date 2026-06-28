import type FormSubmissionUserMessageType from "@/types/form-submission-user-message";
import type FormRequestType from "@/types/form-request";
import { BubbleContent } from "@/components/ui/bubble";

type UserFormSubmissionProps = {
    formFields: FormRequestType["fields"];
    userFields: FormSubmissionUserMessageType["fields"];
}
const UserFormSubmission = ({
    formFields,
    userFields,
}: UserFormSubmissionProps) => {

    

    return (
        <BubbleContent>
            {formFields.map(formField=>{
                const userField = userFields.find(userField=>userField.fieldId === formField.fieldId);
                return (
                    <div key={formField.fieldId}>
                        <span>{formField.label}: </span>
                        <span>{userField?.prettyValue || userField?.value || "-"}</span>
                    </div>
                )
            })}
        </BubbleContent>
    )
}

export default UserFormSubmission;