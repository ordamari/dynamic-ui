import type { ReactNode } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"

type ScrollPanelProps = {
    children: ReactNode
    className?: string
}

const ScrollPanel = ({ children, className }: ScrollPanelProps) => {
    return (
        <ScrollArea className="min-h-0 flex-1">
            <div className={cn("flex flex-col gap-6 p-4", className)}>
                {children}
            </div>
        </ScrollArea>
    )
}

export default ScrollPanel
