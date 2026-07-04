import ContentContainer from "@/components/layout/content-container"

const Header = () => {
    return (
        <header className="shrink-0 border-b bg-background">
            <ContentContainer className="flex items-center py-3">
                <h1 className="text-sm font-semibold tracking-tight">Chat</h1>
            </ContentContainer>
        </header>
    )
}

export default Header
