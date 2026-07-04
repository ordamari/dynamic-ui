import type { ReactNode } from "react"

type ScreenWrapperProps = {
    children: ReactNode
}

const ScreenWrapper = ({ children }: ScreenWrapperProps) => {
    return (
        <div className="flex h-dvh flex-col bg-muted/30">{children}</div>
    )
}

export default ScreenWrapper
