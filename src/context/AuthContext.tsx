import { onAuthStateChanged, type User } from 'firebase/auth'
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { auth } from '../lib/firebase'

type AuthStatus = 'loading' | 'signed-in' | 'signed-out'

type AuthValue = {
  user: User | null
  status: AuthStatus
}

const AuthContext = createContext<AuthValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [status, setStatus] = useState<AuthStatus>('loading')

  useEffect(() => {
    // Firebase tells us who is signed in now, and again on every change
    const unsubscribe = onAuthStateChanged(auth, (current) => {
      setUser(current)
      setStatus(current ? 'signed-in' : 'signed-out')
    })
    return unsubscribe // stop listening when the app closes
  }, [])

  return <AuthContext.Provider value={{ user, status }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const value = useContext(AuthContext)
  if (!value) {
    throw new Error('useAuth must be used inside <AuthProvider>')
  }
  return value
}
