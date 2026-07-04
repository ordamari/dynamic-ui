import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

type ComposerFooterProps = {
    children: ReactNode
    className?: string
}

const ComposerFooter = ({ children, className }: ComposerFooterProps) => {
    return (
        <div className={cn("shrink-0 border-t bg-background p-4", className)}>
            {children}
        </div>
    )
}

export default ComposerFooter
