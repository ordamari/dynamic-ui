import Conversation from "@/components/applicative/conversation"
import UserInput from "@/components/applicative/user-input"
import Header from "@/components/layout/header"
import MainWrapper from "@/components/layout/main-wrapper"
import ScreenWrapper from "@/components/layout/screen-wrapper"
import { ChatProvider } from "@/context/chat-context"

function App() {
  return (
    <ChatProvider>
      <ScreenWrapper>
        <Header />
        <MainWrapper>
          <Conversation />
          <UserInput />
        </MainWrapper>
      </ScreenWrapper>
    </ChatProvider>
  )
}

export default App
