import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

type ContentContainerProps = {
    children: ReactNode
    className?: string
}

const ContentContainer = ({ children, className }: ContentContainerProps) => {
    return (
        <div className={cn("mx-auto w-full max-w-3xl px-4", className)}>
            {children}
        </div>
    )
}

export default ContentContainer
