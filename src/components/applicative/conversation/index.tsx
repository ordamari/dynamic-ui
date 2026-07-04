import UserMessage from "@/components/applicative/user-message";
import LlmMessage from "@/components/applicative/llm-message";
import { useChat } from "@/hooks/useChat";

const Conversation = () => {
    const { entries } = useChat();

    return (
        <div className="flex flex-col gap-4">
            {entries.map((entry) =>
                entry.role === "user" ? (
                    <UserMessage key={entry.id} message={entry.message} />
                ) : (
                    <LlmMessage key={entry.id} message={entry.message} />
                ),
            )}
        </div>
    );
};

export default Conversation;
