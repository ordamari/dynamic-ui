import type FormRequestType from "@/types/form-request";
const forms: Record<string, FormRequestType> = {
    "123": {
        message: "Please fill out the form to continue.",
        fields: [
            {
                label: "Full Name",
                fieldId: "123",
            },
            {
                label: "Email",
                fieldId: "124",
            },
            {
                label: "Phone",
                fieldId: "125",
            },
        ]
    }
}

type WithFormProps = {
formId: string;
children: (form: FormRequestType) => React.ReactNode;
}

const WithForm = ({ children, formId }: WithFormProps) => {
    
    const form = forms[formId];

    if (!form) {
        <span>Form not found</span>
    }
    
    return children(form)

}

export default WithForm;