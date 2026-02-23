import React from 'react'
import { useAuthStore } from '../store/useAuthStore';
function LoginPage() {
  const {isLoading,authUser,login}=useAuthStore();
  return (
    <div>
      login
    </div>
  )
}

export default LoginPage
