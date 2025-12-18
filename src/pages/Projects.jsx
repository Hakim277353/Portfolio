import React, { useState, useMemo } from 'react'
import ProjectCard from '../components/ProjectCard'

// -----------------------------
// Page Projects : affiche la liste des projets avec filtres et recherche.
// Chaque projet est affiché via le composant ProjectCard.
// -----------------------------

// Données de projets en exemple (normalement récupérées via une API)
const initialProjects = [
  { 
    id: '1', 
    title: 'Site Web de Parc Zoologique', 
    short: 'Site vitrine pour un parc zoologique', 
    category: 'Web', 
    details: 'Site construit avec HTML5 et CSS3', 
    tech: ['HTML5/CSS3','PHP/MySQL','PHP/JavaScript','Bootstrap 5','jQuery'], 
    images: [], 
    links: { repo: 'https://github.com/Hakim277353/Zafari' } 
  },
  { 
    id: '2', 
    title: 'Carnet de contact', 
    short: 'Application de gestion des Contact', 
    category: 'Application', 
    details: 'CRUD localStorage', 
    tech: ['React'], 
    images: [], 
    links: { repo: 'https://github.com/Hakim277353/flutter_app' }
  },
  { 
    id: '3', 
    title: 'Portfolio Vitrine', 
    short: 'Présentation de projets', 
    category: 'Design', 
    details: 'Portfolio responsive', 
    tech: ['React','Vite'], 
    images: [], 
    links: { demo: 'https://portfolio-demo.com' } 
  }
]

export default function Projects(){
  // État local des projets
  const [projects] = useState(initialProjects)

  // État pour le filtre de catégorie ("All" = toutes les catégories)
  const [categoryFilter, setCategoryFilter] = useState('All')
  // État pour la recherche texte libre
  const [searchQuery, setSearchQuery] = useState('')

  // Liste des catégories disponibles (calculée dynamiquement)
  const categories = useMemo(() => {
    return ['All', ...Array.from(new Set(initialProjects.map(p => p.category)))]
  }, [])

  const filteredProjects = useMemo(() => {
    // Si une catégorie est sélectionnée, on ne garde que les projets correspondants
    // Si une recherche est saisie, on filtre aussi sur le titre, la description, etc.
    return projects
      .filter(p => {
        if (categoryFilter !== 'All' && p.category !== categoryFilter) return false
        if (searchQuery) {
          const query = searchQuery.toLowerCase()
          return (
            p.title.toLowerCase().includes(query) ||
            p.short.toLowerCase().includes(query) ||
            p.details.toLowerCase().includes(query) ||
            p.tech.some(t => t.toLowerCase().includes(query))
          )
        }
        return true
      })
  }, [projects, categoryFilter, searchQuery])

  return (
    <div className="container">
      <h2>Projets</h2>
      <div className="card">
        <div style={{marginBottom:24}}>
          {/* Barre de recherche */}
          <div className="form-row" style={{marginBottom:16}}>
            <input
              type="search"
              placeholder="Rechercher par titre, description ou technologie..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{
                padding:'8px 12px',
                border:'1px solid var(--border)',
                borderRadius:6,
                background:'var(--bg)',
                color:'var(--text)'
              }}
            />
          </div>

          {/* Filtres par catégorie */}
          <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setCategoryFilter(category)}
                className={`button ${categoryFilter === category ? '' : 'outline'}`}
                style={{
                  background: categoryFilter === category ? 'var(--accent)' : 'transparent',
                  border: '1px solid var(--accent)',
                  color: categoryFilter === category ? 'white' : 'var(--accent)',
                  opacity: categoryFilter === category ? 1 : 0.7
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Message si aucun résultat */}
        {filteredProjects.length === 0 && (
          <p className="small" style={{textAlign:'center',margin:'24px 0'}}>
            Aucun projet ne correspond à ces critères.
          </p>
        )}

        {/* Grille de projets */}
        <div className="projects-grid">
          {filteredProjects.map(p => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </div>
  )
}
