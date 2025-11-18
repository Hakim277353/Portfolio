// Card component to display a project summary.
// Shows title, category and short description. Provides a quick preview in a modal
// and a link to the project detail page.
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Modal from './Modal'

export default function ProjectCard({ project }){
  // Local state to control the preview modal visibility.
  const [showModal, setShowModal] = useState(false)

  return (
    <>
      <div className="card">
        <h3>{project.title}</h3>
        <p className="small">{project.category}</p>
        <p>{project.short}</p>
        <div style={{display:'flex',gap:12,alignItems:'center'}}>
          {/* Open modal for a quick preview */}
          <button onClick={() => setShowModal(true)} className="small" style={{background:'none',border:'none',cursor:'pointer',color:'var(--accent)'}}>
            Aperçu rapide
          </button>
          {/* Link to the full project detail route */}
          <Link to={`/project/${project.id}`} className="small">Voir le projet →</Link>
        </div>
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
        <h2>{project.title}</h2>
        <p className="small">{project.category}</p>
        <p>{project.details}</p>
        <p><strong>Technologies :</strong> {project.tech.join(', ')}</p>
        {project.links.demo && (
          <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="button" style={{marginRight:8}}>
            Démo
          </a>
        )}
        {project.links.repo && (
          <a href={project.links.repo} target="_blank" rel="noopener noreferrer" className="button">
            Code source
          </a>
        )}
      </Modal>
    </>
  )
}
