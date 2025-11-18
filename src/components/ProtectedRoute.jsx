// Simple route guard component.
// Redirects to /login when the user is not authenticated.
import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute({ children }){
  const { isLoggedIn } = useAuth()
  // If not logged in, navigate to login page.
  if(!isLoggedIn) return <Navigate to="/login" replace />
  return children
}
