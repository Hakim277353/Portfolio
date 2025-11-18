// Navigation bar component.
// Displays main navigation links, theme toggle and auth actions.
import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'

export default function Navbar(){
  const { isLoggedIn, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()

  return (
    <nav className="nav">
      <div>
        <Link to="/home" className="brand">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true" width="20" height="20" style={{flex:'0 0 auto'}}>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7a2 2 0 012-2h3l1 2h6l1-2h3a2 2 0 012 2v11a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V6a4 4 0 018 0v1" />
          </svg>
          <strong>Portfolio</strong>
        </Link>
      </div>
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        <Link to="/home">Accueil</Link>
        <Link to="/projects">Projets</Link>
        <Link to="/blog">Blog</Link>
        <Link to="/contact">Contact</Link>
        <button 
          onClick={toggleTheme} 
          className="theme-toggle" 
          title={theme === 'light' ? 'Activer le mode sombre' : 'Activer le mode clair'}
          aria-label={theme === 'light' ? 'Activer le mode sombre' : 'Activer le mode clair'}
        >
          {theme === 'light' ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{transition:'transform 0.5s'}}>
              <path d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z" fill="#4f46e5"/>
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{transition:'transform 0.5s'}}>
              <circle cx="12" cy="12" r="5" fill="#facc15"/>
              <g stroke="#facc15" strokeWidth="2">
                <line x1="12" y1="1" x2="12" y2="4"/>
                <line x1="12" y1="20" x2="12" y2="23"/>
                <line x1="4.22" y1="4.22" x2="6.34" y2="6.34"/>
                <line x1="17.66" y1="17.66" x2="19.78" y2="19.78"/>
                <line x1="1" y1="12" x2="4" y2="12"/>
                <line x1="20" y1="12" x2="23" y2="12"/>
                <line x1="4.22" y1="19.78" x2="6.34" y2="17.66"/>
                <line x1="17.66" y1="6.34" x2="19.78" y2="4.22"/>
              </g>
            </svg>
          )}
        </button>
        {!isLoggedIn ? (
          <Link to="/login">Login</Link>
        ) : (
          <button className="button" onClick={logout}>Déconnexion</button>
        )}
      </div>
    </nav>
  )
}
