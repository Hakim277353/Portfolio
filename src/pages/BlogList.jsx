import React from 'react'
import { Link } from 'react-router-dom'

const samplePosts = [
  {
    id: 1,
    title: 'Introduction à React',
    excerpt: 'Un guide simple pour débuter avec React et ses hooks fondamentaux.',
    date: '2023-11-04',
    category: 'React',
    content: `
      # Introduction à React

      React est une bibliothèque JavaScript pour construire des interfaces utilisateur.
      Dans cet article, nous allons explorer les concepts de base.

      ## Les Hooks fondamentaux

      - useState : pour gérer l'état local
      - useEffect : pour les effets de bord
      - useContext : pour le state global

      ## Exemple simple

      \`\`\`jsx
      function Counter() {
        const [count, setCount] = useState(0);
        return (
          <button onClick={() => setCount(count + 1)}>
            Count: {count}
          </button>
        );
      }
      \`\`\`
    `
  },
  {
    id: 2,
    title: 'CSS moderne avec les variables',
    excerpt: 'Comment utiliser les variables CSS pour créer des thèmes dynamiques.',
    date: '2023-11-03',
    category: 'CSS',
    content: `
      # CSS moderne avec les variables

      Les variables CSS (custom properties) permettent de créer des thèmes facilement.

      ## Exemple de thème

      \`\`\`css
      :root {
        --primary-color: #4f46e5;
        --text-color: #111827;
      }

      .dark-theme {
        --primary-color: #818cf8;
        --text-color: #f3f4f6;
// -----------------------------
// Page liste de blog : affiche une liste d'articles de blog d'exemple.
// Exporte samplePosts pour être utilisé dans BlogPost.
// -----------------------------
      }
      \`\`\`
    `
  }
]

export default function BlogList() {
  return (
    <div className="container">
      <h2>Blog</h2>
      <div className="blog-grid">
        {samplePosts.map(post => (
          <article key={post.id} className="card blog-card">
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
            <div className="blog-meta">
              <span className="small">{post.category}</span>
              <span className="small">•</span>
              <span className="small">{new Date(post.date).toLocaleDateString()}</span>
            </div>
            <Link to={`/blog/${post.id}`} className="small" style={{marginTop:12,display:'inline-block'}}>
              Lire l'article →
            </Link>
          </article>
        ))}
      </div>
    </div>
  )
}

export { samplePosts }