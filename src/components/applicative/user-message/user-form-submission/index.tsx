import type FormSubmissionUserMessageType from "@/types/form-submission-user-message";
import type FormRequestField from "@/types/form-request-field";
import { BubbleContent } from "@/components/ui/bubble";

type UserFormSubmissionProps = {
    formFields: FormRequestField[];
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