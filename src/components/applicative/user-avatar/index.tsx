import { User } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const UserAvatar = () => {
    return (
        <Avatar className="size-8">
            <AvatarFallback className="text-xs">
                <User className="size-3.5" />
            </AvatarFallback>
        </Avatar>
    )
}

export default UserAvatar
