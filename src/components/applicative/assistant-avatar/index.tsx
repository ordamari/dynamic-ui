import { Bot } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const AssistantAvatar = () => {
    return (
        <Avatar className="size-8">
            <AvatarFallback className="text-xs">
                <Bot className="size-3.5" />
            </AvatarFallback>
        </Avatar>
    )
}

export default AssistantAvatar
