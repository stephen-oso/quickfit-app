import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('qf_user')
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  })

  function login(email, password) {
    // Simulate auth — accepts any non-empty credentials
    const displayName = email.includes('@')
      ? email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
      : email
    const u = {
      name:      displayName,
      email,
      phone:     '',
      type:      'Tradesperson',
      initials:  getInitials(displayName),
      joinDate:  'March 2026',
      address:   '2847 Jane Street, Vaughan, ON  L4K 2G3',
    }
    setUser(u)
    localStorage.setItem('qf_user', JSON.stringify(u))
  }

  function signup({ name, email, phone, type }) {
    const u = {
      name,
      email,
      phone,
      type,
      initials: getInitials(name),
      joinDate: new Date().toLocaleDateString('en-CA', { month: 'long', year: 'numeric' }),
      address:  '',
    }
    setUser(u)
    localStorage.setItem('qf_user', JSON.stringify(u))
  }

  function logout() {
    setUser(null)
    localStorage.removeItem('qf_user')
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
