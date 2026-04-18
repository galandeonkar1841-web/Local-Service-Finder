import React from 'react'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer-logo">⚡ NearFix</span>
          <p>Connecting you with trusted local professionals, fast.</p>
        </div>
        <div className="footer__links">
          <span>© 2025 NearFix. Built with React + Vite.</span>
        </div>
      </div>
    </footer>
  )
}
