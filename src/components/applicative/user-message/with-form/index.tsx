import type { ReactNode } from "react"
import type FormRequestType from "@/types/form-request"
import { useChat } from "@/hooks/useChat"

type WithFormProps = {
    formId: string
    children: (form: FormRequestType) => ReactNode
}

const WithForm = ({ children, formId }: WithFormProps) => {
    const { forms } = useChat();
    const form = forms[formId];

    if (!form) {
        return <span>Form not found</span>;
    }

    return children(form);
};

export default WithForm;
