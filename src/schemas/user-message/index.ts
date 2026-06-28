import RegularUserMessageSchema from "@/schemas/user-message/regular-user-message";
import FormSubmissionUserMessageSchema from "@/schemas/user-message/form-submission-user-message";

const UserMessage = RegularUserMessageSchema.or(FormSubmissionUserMessageSchema);

export default UserMessage;

