// Home page showing a brief profile card. Uses the authenticated user's info from context.
import React from 'react'
import { useAuth } from '../context/AuthContext'

export default function Home(){
  const { user } = useAuth()
// -----------------------------
// Page d'accueil : affiche une carte de profil avec les infos de l'utilisateur connecté.
// Utilise le contexte Auth pour récupérer l'utilisateur.
// -----------------------------
  return (
    <div className="container">
      <div className="card" style={{display:'flex',gap:16,alignItems:'center'}}>
        <img src={'/image/mon%20image.jpeg'} alt="Almia Hakim" style={{width:120,height:120,borderRadius:8,objectFit:'cover'}} />
        <div>
          <h2>Bonjour, mon nom est Almia Hakim</h2>
          <p className="small">{user?.role}</p>
          <p>Étudiant — Développeur front-end. Compétences : React, JavaScript, HTML, CSS.</p>
        </div>
      </div>
    </div>
  )
}
