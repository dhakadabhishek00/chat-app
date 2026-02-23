import React from 'react'
import { useAuthStore } from '../store/useAuthStore';
function ChatPage() {
  const {isLoading,authUser,login}=useAuthStore();
  return (
    <div>
      Chatpage
    </div>
  )
}

export default ChatPage
