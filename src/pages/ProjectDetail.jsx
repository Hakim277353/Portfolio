// Project detail page (demo).
// In a real application you would fetch the project by id from an API.
import React from 'react'
import { useParams, Link } from 'react-router-dom'

// For demo we re-declare sample data. In real app fetch by id from API.
const sample = [
  { id: '1', title: 'Site Web de Parc Zoologique', short: 'Site vitrine pour un parc zoologique', category: 'Web', details: 'Site construit avec HTML5 et CSS3', tech: ['HTML5/CSS3','PHP/MySQL','PHP/JavaScript','Bootstrap 5','jQuery'], images: [], links: { repo: 'https://github.com/Hakim277353/Zafari' } },
  { id: '2', title: 'Chore-Tracker', short: 'Application de gestion des corvées', category: 'Web', details: 'CRUD localStorage', tech: ['React','LocalStorage'], images: [], links: { repo: 'https://github.com/Hakim277353/Chore-Tracker' } },
  { id: '3', title: 'Portfolio Vitrine', short: 'Présentation de projets', category: 'Design', details: 'Portfolio responsive', tech: ['HTML','CSS'], images: [], links: { demo:'#' } }
]

export default function ProjectDetail(){
  const { id } = useParams()
  const project = sample.find(p => p.id === id)
  if(!project) return <div className="container"><p>Projet introuvable.</p></div>
  return (
    <div className="container">
      <div className="card">
        {/* Retour à la liste des projets */}
        <Link to="/projects" className="small">&larr; Retour aux projets</Link>
        <h2>{project.title}</h2>
        <p className="small">{project.category}</p>
        <p>{project.details}</p>
        <p><strong>Technos :</strong> {project.tech.join(', ')}</p>
        <div style={{marginTop:12}}>
          <a href={project.links.demo || project.links.repo || '#'}>Lien du projet</a>
        </div>
      </div>
    </div>
  )
}
