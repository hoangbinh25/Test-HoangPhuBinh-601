"use client"
import React, { useState } from 'react'

function IconHome({ className = '' }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M3 11.5L12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V11.5z" fill="currentColor" />
    </svg>
  )
}

function IconExplore({ className = '' }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm3.5 6.5L9 15l-2.5-6.5L15.5 8.5z" fill="currentColor" />
    </svg>
  )
}

function IconUser({ className = '' }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-4 0-7 2-7 4v2h14v-2c0-2-3-4-7-4z" fill="currentColor" />
    </svg>
  )
}

export default function Nav() {
  const [active, setActive] = useState<'home' | 'explore' | 'profile'>('home')

  return (
    <nav className="nav" aria-label="Main Navigation">
      <ul className="nav-list nav-desktop" role="list">
        <li>
          <button
            className={`nav-btn ${active === 'home' ? 'active' : ''}`}
            onClick={() => setActive('home')}
            aria-label="Home"
          >
            <IconHome />
            <span className="nav-label">Home</span>
          </button>
        </li>
        <li>
          <button
            className={`nav-btn ${active === 'explore' ? 'active' : ''}`}
            onClick={() => setActive('explore')}
            aria-label="Explore"
          >
            <IconExplore />
            <span className="nav-label">Explore</span>
          </button>
        </li>
        <li>
          <button
            className={`nav-btn ${active === 'profile' ? 'active' : ''}`}
            onClick={() => setActive('profile')}
            aria-label="Profile"
          >
            <IconUser />
            <span className="nav-label">Profile</span>
          </button>
        </li>
      </ul>

      {/* Bottom navigation for mobile devices */}
      <div className="bottom-nav" role="navigation" aria-label="Mobile Bottom Navigation">
        <button className={`bottom-nav-item ${active === 'home' ? 'active' : ''}`} onClick={() => setActive('home')} aria-label="Home">
          <IconHome />
        </button>
        <button className={`bottom-nav-item ${active === 'explore' ? 'active' : ''}`} onClick={() => setActive('explore')} aria-label="Explore">
          <IconExplore />
        </button>
        <button className={`bottom-nav-item ${active === 'profile' ? 'active' : ''}`} onClick={() => setActive('profile')} aria-label="Profile">
          <IconUser />
        </button>
      </div>
    </nav>
  )
}
