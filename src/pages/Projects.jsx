// Projects page: holds sample projects, search and category filters.
// Maps each project to a `ProjectCard` component.
import React, { useState, useMemo } from 'react'
import ProjectCard from '../components/ProjectCard'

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
    title: 'Chore-Tracker', 
    short: 'Application de gestion des corvées', 
    category: 'Web', 
    details: 'CRUD localStorage', 
    tech: ['React','LocalStorage'], 
    images: [], 
    links: { repo: 'https://github.com/Hakim277353/Chore-Tracker' }
  },
  { 
    id: '3', 
    title: 'Portfolio Vitrine', 
    short: 'Présentation de projets', 
    category: 'Design', 
    details: 'Portfolio responsive', 
    tech: ['HTML','CSS'], 
    images: [], 
    links: { demo: 'https://portfolio-demo.com' } 
  }
]

export default function Projects(){
  // Projects state: here we keep a local copy of sample projects.
  // In a real app this would come from an API call (useEffect + fetch).
  const [projects] = useState(initialProjects)

  // UI state for filters
  // `categoryFilter` stores the selected category (or 'All').
  const [categoryFilter, setCategoryFilter] = useState('All')
  // `searchQuery` stores the free-text search input.
  const [searchQuery, setSearchQuery] = useState('')

  const categories = useMemo(() => {
    // Build a categories list from the initial projects and add an 'All' option.
    // useMemo avoids recomputing on every render.
    return ['All', ...Array.from(new Set(initialProjects.map(p => p.category)))]
  }, [])

  const filteredProjects = useMemo(() => {
    // Apply category filter and search query.
    // - If a category is selected (not 'All'), only keep matching projects.
    // - If a search query is present, check title, short, details and tech array for matches.
    // The filter function returns true to keep the project.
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
