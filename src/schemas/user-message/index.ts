import RegularUserMessageSchema from "@/schemas/user-message/regular-user-message";
import FormSubmissionUserMessageSchema from "@/schemas/user-message/form-submission-user-message";

const UserMessageSchema = RegularUserMessageSchema.or(
    FormSubmissionUserMessageSchema,
);

export default UserMessageSchema;

