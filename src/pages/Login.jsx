import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const { login } = useAuth()

  // Simple email format validation
  function validateEmail(value){
    const v = value.trim()
    // Basic regex for email validation
    const re = /^\S+@\S+\.\S+$/
    return re.test(v)
  }

  function handleSubmit(e){
    e.preventDefault()
    // authentification simple côté client
    // Seuls ces identifiants sont autorisés
    const allowedEmail = 'almiahakim@gmail.com'
    const allowedPassword = '277353'
    // Clear previous errors
    setError('')
    setEmailError('')
    setPasswordError('')

    // Client-side validation
    let valid = true
    if(!validateEmail(email)){
      setEmailError('Veuillez entrer une adresse email valide.')
      valid = false
    }
    if(password.length < 5){
      setPasswordError('Le mot de passe doit contenir au moins 5 caractères.')
      valid = false
    }
    if(!valid) return

    // Check demo credentials
    if(email.trim().toLowerCase() === allowedEmail && password === allowedPassword){
      setError('')
      // Call context login to set user and navigate to /home
      login(email.trim())
    } else {
      setError('Email ou mot de passe incorrect.')
    }
  }
// -----------------------------
// Page de connexion : formulaire d'authentification simple (démonstration)
// Vérifie l'email et le mot de passe côté client, puis utilise le contexte Auth.
// -----------------------------
  return (
    <div className="container">
      <div className="card" style={{maxWidth:650,margin:'60px auto',padding:'32px'}}>
        <h2>Se connecter</h2>
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <label>Email</label>
            <input
              value={email}
              onChange={e=>{
                setEmail(e.target.value)
                // live-validate email and clear message when valid
                if(emailError && validateEmail(e.target.value)) setEmailError('')
              }}
              required
              aria-invalid={!!emailError}
            />
            {emailError && <div style={{color:'red', marginTop:8, fontSize:'0.95rem'}}>{emailError}</div>}
          </div>

          <div className="form-row">
            <label>Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={e=>{
                setPassword(e.target.value)
                if(passwordError && e.target.value.length >= 6) setPasswordError('')
              }}
              required
              aria-invalid={!!passwordError}
            />
            {passwordError && <div style={{color:'red', marginTop:8, fontSize:'0.95rem'}}>{passwordError}</div>}
          </div>

          {error && (
            <div style={{color:'red', marginTop:12, fontSize:'0.95rem', fontWeight:600}}>{error}</div>
          )}

          <div style={{display:'flex', justifyContent:'center', marginTop:16}}>
            <button className="button" type="submit" style={{padding:'12px 32px', fontSize:'1rem'}} disabled={!validateEmail(email) || password.length < 6}>
              Se connecter
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
