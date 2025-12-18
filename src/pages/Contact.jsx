import React, { useState } from 'react'

export default function Contact(){
  const [name,setName] = useState('')
  const [email,setEmail] = useState('')
  const [message,setMessage] = useState('')
  const [status,setStatus] = useState(null)

  function handleSubmit(e){
    e.preventDefault()
    // Simulate sending — prepare payload for backend POST
    const payload = { name, email, message, date: new Date().toISOString() }
    console.log('Envoi message (simulé):', payload)
    setStatus('Message envoyé (simulé). Merci !')
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <div className="container">
      <div className="card" style={{maxWidth:720,margin:'24px auto'}}>
        <h2>Contact</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label>Nom</label>
            <input value={name} onChange={e=>setName(e.target.value)} required />
          </div>
          <div className="form-row">
            <label>Email</label>
            <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
          </div>
          <div className="form-row">
            <label>Message</label>
            <textarea value={message} onChange={e=>setMessage(e.target.value)} rows={6} required />
          </div>
          <button className="button" type="submit">Envoyer</button>
        </form>
        {status && <p className="small">{status}</p>}
      </div>
    </div>
  )
}

// -----------------------------
// Page Contact : formulaire contrôlé pour envoyer un message (simulation, pas d'envoi réel)
// Affiche un message de confirmation après soumission.
// -----------------------------
