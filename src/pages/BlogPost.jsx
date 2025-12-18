import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { samplePosts } from './BlogList'

export default function BlogPost() {
  const { id } = useParams()
  // Find the post in the local sample data (demo-only).
  const post = samplePosts.find(p => p.id === parseInt(id))

  if (!post) {
    return (
      <div className="container">
        <p>Article introuvable.</p>
        <Link to="/blog">&larr; Retour au blog</Link>
      </div>
    )
  }

  return (
    <div className="container">
      <article className="card">
        <Link to="/blog" className="small">&larr; Retour au blog</Link>
        <h1 style={{marginTop:16}}>{post.title}</h1>
        <div className="blog-meta">
          <span className="small">{post.category}</span>
          <span className="small">•</span>
          <span className="small">{new Date(post.date).toLocaleDateString()}</span>
        </div>
        <div style={{marginTop:24}}>
          {post.content.split('\n').map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
      </article>
    </div>
  )
}
// -----------------------------
// Page d'article de blog : affiche un article selon l'id dans l'URL.
// Les données proviennent de BlogList (exemple local).
// -----------------------------