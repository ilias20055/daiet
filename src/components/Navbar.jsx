import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import ThemeToggle from './ThemeToggle.jsx'

function NavItem({ to, label, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `px-3 py-2 rounded-lg transition-colors ${isActive ? 'text-green-500' : 'text-gray-300 hover:text-white'}`
      }
    >
      {label}
    </NavLink>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const links = [
    { to: '/', label: 'Home' },
    { to: '/programs', label: 'Programs' },
    { to: '/recipes', label: 'Recipes' },
    { to: '/bmi', label: 'BMI' },
    { to: '/testimonials', label: 'Testimonials' },
    { to: '/contact', label: 'Contact' },
  ]

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mt-4 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl">
          <div className="flex items-center justify-between px-4 py-3 sm:px-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-linear-to-br from-green-500 to-green-600 shadow-[0_0_25px_rgba(34,197,94,0.35)]"></div>
              <span className="text-lg font-bold tracking-wide">DAIET</span>
            </Link>
            <nav className="hidden md:flex items-center gap-1">
              {links.map((l) => (
                <NavItem key={l.to} to={l.to} label={l.label} />
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Link to="/programs" className="btn-primary hidden sm:inline-flex">
                Start Now
              </Link>
              <button
                className="md:hidden inline-flex items-center justify-center rounded-xl border border-white/15 p-2 text-gray-200 hover:bg-white/10"
                onClick={() => setOpen((o) => !o)}
                aria-label="Toggle menu"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>
          {open && (
            <div className="md:hidden px-4 pb-4 sm:px-6">
              <div className="grid gap-1">
                {links.map((l) => (
                  <NavItem
                    key={l.to}
                    to={l.to}
                    label={l.label}
                    onClick={() => {
                      setOpen(false)
                    }}
                  />
                ))}
              </div>
              <Link
                to="/programs"
                onClick={() => setOpen(false)}
                className="btn-primary mt-3 w-full text-center"
              >
                Start Now
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
