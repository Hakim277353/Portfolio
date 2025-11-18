// Authentication context (demo).
// Manages a very simple client-side auth state and provides `login`/`logout` helpers.
// NOTE: This is for demo purposes only — replace with secure auth flow in production.
import React, { createContext, useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'

const AuthContext = createContext()

export function AuthProvider({ children }){
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  function login(email){
    // Set demo user and navigate to home
    setIsLoggedIn(true)
    setUser({ email, name: 'Almia Hakim', role: 'Etudiant ISGB 2025-2026' })
    navigate('/home')
  }

  function logout(){
    // Clear state and navigate to login
    setIsLoggedIn(false)
    setUser(null)
    navigate('/login')
  }

  return (
    <AuthContext.Provider value={{ isLoggedIn, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(){
  return useContext(AuthContext)
}
