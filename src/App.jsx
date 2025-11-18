// App layout and route definitions.
// Defines top-level routes and wraps pages with ThemeProvider.
import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Login from './pages/Login'
import Home from './pages/Home'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Contact from './pages/Contact'
import BlogList from './pages/BlogList'
import BlogPost from './pages/BlogPost'
import ProtectedRoute from './components/ProtectedRoute'
import { ThemeProvider } from './context/ThemeContext'

export default function App(){
  return (
    <ThemeProvider>
      <div>
        <Navbar />
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/projects" element={<ProtectedRoute><Projects /></ProtectedRoute>} />
          <Route path="/project/:id" element={<ProtectedRoute><ProjectDetail /></ProtectedRoute>} />
          <Route path="/contact" element={<ProtectedRoute><Contact /></ProtectedRoute>} />
          <Route path="/blog" element={<ProtectedRoute><BlogList /></ProtectedRoute>} />
          <Route path="/blog/:id" element={<ProtectedRoute><BlogPost /></ProtectedRoute>} />
          <Route path="*" element={<div className="container"><p>Page introuvable.</p></div>} />
        </Routes>
        <Footer />
      </div>
    </ThemeProvider>
  )
}
