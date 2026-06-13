import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'

// Navigation links definition — easy to maintain
const navLinks = [
  { to: '/',         label: 'Dashboard' },
  { to: '/add',      label: 'Add Course' },
  { to: '/history',  label: 'Course History' },
  { to: '/progress', label: 'Progress Overview' },
]

export default function Navbar() {
  // Controls mobile menu open/close
  const [menuOpen, setMenuOpen] = useState(false)

  // Helper: active link gets a filled blue style; inactive gets ghost
  function linkClass({ isActive }) {
    return isActive
      ? 'bg-brand-600 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-colors'
      : 'text-slate-600 hover:text-brand-600 hover:bg-brand-50 px-4 py-2 rounded-xl text-sm font-medium transition-colors'
  }

  return (
    <nav className="bg-white border-b border-slate-100 shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">

          {/* ── Logo / Brand ──────────────────────────────── */}
          <div className="flex items-center gap-2">
            {/* Simple SVG book icon */}
            <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <span className="font-display font-bold text-slate-800 text-base hidden sm:block">
              LearningTracker
            </span>
          </div>

          {/* ── Desktop links ─────────────────────────────── */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <NavLink key={link.to} to={link.to} end={link.to === '/'} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* ── Mobile hamburger ──────────────────────────── */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
            onClick={() => setMenuOpen(prev => !prev)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              // X icon
              <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              // Hamburger icon
              <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* ── Mobile dropdown menu ───────────────────────── */}
        {menuOpen && (
          <div className="md:hidden pb-3 flex flex-col gap-1">
            {navLinks.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={linkClass}
                onClick={() => setMenuOpen(false)}  // close menu on navigate
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}
