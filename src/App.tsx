import Conversation from "./components/applicative/conversation"
import UserInput from "./components/applicative/user-input"
import { ChatProvider } from "@/context/chat-context"

function App() {
  return (
    <ChatProvider>
      <div className="flex flex-col px-4 justify-between h-screen">
      <Conversation />
      <UserInput />
      </div>
    </ChatProvider>
  )
}

export default App
