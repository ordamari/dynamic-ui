import type { ReactNode } from "react"

type MainWrapperProps = {
    children: ReactNode
}

const MainWrapper = ({ children }: MainWrapperProps) => {
    return (
        <main className="mx-auto flex min-h-0 w-full max-w-3xl flex-1 flex-col">
            {children}
        </main>
    )
}

export default MainWrapper
