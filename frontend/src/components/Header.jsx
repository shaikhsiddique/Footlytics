// src/components/Header.jsx
import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { checkHealth } from '../lib/api'

const navLinkClass = ({ isActive }) =>
  `font-mono text-[10.5px] tracking-widest2 uppercase transition-colors ${
    isActive ? 'text-pitch' : 'text-ink-faint hover:text-ink-soft'
  }`

export default function Header() {
  const [apiStatus, setApiStatus] = useState('checking')

  useEffect(() => {
    checkHealth()
      .then(() => setApiStatus('online'))
      .catch(() => setApiStatus('offline'))
  }, [])

  return (
    <header className="border-b border-ink/20 bg-paper/75 backdrop-blur-xl sticky top-0 z-30 relative">
      <div
        className="absolute inset-0 bg-stadium-night bg-cover bg-center opacity-[0.12] pointer-events-none"
        aria-hidden="true"
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4 relative">
        <NavLink to="/" className="flex items-center gap-3 shrink-0">
          <div
            className="w-9 h-9 rounded-sm bg-footballer-kick bg-cover bg-center border border-ink/20 shadow-lg shadow-pitch/20"
            aria-hidden="true"
          />
          <div className="flex items-baseline gap-3">
            <span className="font-display text-2xl text-ink leading-none tracking-kit">SCOUT</span>
            <span className="font-mono text-[10px] text-ink-faint tracking-widest2 hidden sm:inline">
              DOSSIER FORM 4&ndash;A
            </span>
          </div>
        </NavLink>

        <nav className="flex items-center gap-4 sm:gap-6">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
        </nav>

        <div className="flex items-center gap-2 font-mono text-[10.5px] text-ink-faint bg-paper-deep/60 backdrop-blur-sm px-3 py-1.5 rounded-full border border-ink/15 shrink-0">
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              apiStatus === 'online' ? 'bg-pitch' : apiStatus === 'offline' ? 'bg-stamp' : 'bg-ink-faint animate-pulseSoft'
            }`}
          />
          <span className="hidden xs:inline">
            {apiStatus === 'online' && 'MODELS ONLINE'}
            {apiStatus === 'offline' && 'DEMO MODE'}
            {apiStatus === 'checking' && 'CONNECTING\u2026'}
          </span>
        </div>
      </div>
    </header>
  )
}
