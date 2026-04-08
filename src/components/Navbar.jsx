import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const Logo = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
    <circle cx="14" cy="14" r="13" stroke="#00D4FF" strokeWidth="1.5" />
    <path d="M8 14 L14 8 L20 14 L14 20 Z" fill="#00D4FF" opacity="0.9" />
    <circle cx="14" cy="14" r="3" fill="#0A0A0F" />
    <circle cx="14" cy="14" r="1.5" fill="#00D4FF" />
  </svg>
)

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Tool', to: '/tool' },
  { label: 'How It Works', to: '/how-it-works' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 px-4 pt-3"
      style={{ zIndex: 'var(--z-sticky)' }}
    >
      <nav
        className={`max-w-6xl mx-auto flex items-center justify-between px-5 py-3 rounded-xl transition-all duration-300 ${
          scrolled
            ? 'backdrop-blur-xl border border-[var(--border-subtle)]'
            : ''
        }`}
        style={{
          background: scrolled ? 'rgba(10,10,15,0.85)' : 'transparent',
        }}
      >
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <Logo />
          <span
            className="font-syne font-800 text-lg tracking-tight"
            style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 800, color: 'var(--text-primary)' }}
          >
            Outreach<span style={{ color: 'var(--cyan)' }}>IQ</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm font-medium transition-colors duration-200 cursor-pointer"
              style={{
                fontFamily: 'Inter, sans-serif',
                color: location.pathname === link.to ? 'var(--cyan)' : 'var(--text-secondary)',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-primary)' }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = location.pathname === link.to ? 'var(--cyan)' : 'var(--text-secondary)'
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/tool"
            className="btn-primary px-4 py-2 text-sm"
          >
            Try It Free
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden flex flex-col gap-1.5 cursor-pointer p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span
            className="block w-5 h-0.5 transition-all duration-200"
            style={{
              background: 'var(--text-primary)',
              transform: menuOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none',
            }}
          />
          <span
            className="block w-5 h-0.5 transition-all duration-200"
            style={{
              background: 'var(--text-primary)',
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            className="block w-5 h-0.5 transition-all duration-200"
            style={{
              background: 'var(--text-primary)',
              transform: menuOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none',
            }}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${menuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div
          className="max-w-6xl mx-auto mt-1 rounded-xl p-4 flex flex-col gap-2 border border-[var(--border-subtle)]"
          style={{ background: 'rgba(10,10,15,0.95)', backdropFilter: 'blur(20px)' }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="px-3 py-2.5 rounded-lg text-sm font-medium cursor-pointer transition-colors duration-200"
              style={{
                fontFamily: 'Inter, sans-serif',
                color: location.pathname === link.to ? 'var(--cyan)' : 'var(--text-secondary)',
                background: location.pathname === link.to ? 'var(--cyan-dim)' : 'transparent',
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/tool" className="btn-primary px-4 py-2.5 text-sm text-center mt-2">
            Try It Free
          </Link>
        </div>
      </div>
    </header>
  )
}
