import { createContext, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { STORAGE_KEYS } from '../utils/storage'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage(STORAGE_KEYS.AUTH, null)

  function register({ name, email, password }) {
    if (!name || !email || !password) {
      return { ok: false, error: 'All fields are required.' }
    }
    if (password.length < 6) {
      return { ok: false, error: 'Password must be at least 6 characters.' }
    }
    const account = { name, email, createdAt: Date.now() }
    setUser(account)
    return { ok: true }
  }

  function login({ email, password }) {
    if (!email || !password) {
      return { ok: false, error: 'Email and password are required.' }
    }
    // Fake auth: GitHub's public API needs no credentials, so any well-formed
    // login "succeeds" and creates/reuses a local session.
    setUser((prev) => prev && prev.email === email ? prev : { name: email.split('@')[0], email, createdAt: Date.now() })
    return { ok: true }
  }

  function logout() {
    setUser(null)
  }

  const value = useMemo(
    () => ({ user, isAuthenticated: Boolean(user), login, register, logout }),
    [user]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
