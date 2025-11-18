// Simple modal implemented with a React portal.
// Renders children into document.body when `isOpen` is true.
import React from 'react'
import { createPortal } from 'react-dom'

export default function Modal({ isOpen, onClose, children }) {
  // Don't render anything when closed.
  if (!isOpen) return null
  
  return createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        {children}
      </div>
    </div>,
    document.body
  )
}