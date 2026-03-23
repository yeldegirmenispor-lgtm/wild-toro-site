import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navItems = [
  { to: '/wild-toro', label: '🐂 Demo Oyna' },
  { to: '/wild-toro-nasil-oynanir', label: '📖 Nasıl Oynanır' },
  { to: '/wild-toro-taktikleri', label: '🎯 Taktikler' },
  { to: '/casino-incelemeleri', label: '🏆 Casino İncelemeleri' },
  { to: '/sss', label: '❓ SSS' },
]

const articleItems = [
  { to: '/wild-toro-free-spin', label: 'Free Spin Rehberi' },
  { to: '/wild-toro-rtp', label: 'RTP ve Volatilite' },
  { to: '/boga-oyunu-rehberi', label: 'Boğa Oyunu Rehberi' },
  { to: '/wild-toro-yuruyen-wild', label: 'Yürüyen Wild Sistemi' },
  { to: '/wild-toro-elk-studios', label: 'ELK Studios Rehberi' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [articlesOpen, setArticlesOpen] = useState(false)
  const location = useLocation()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 no-underline">
          <span className="text-3xl">🐂</span>
          <span className="font-display font-bold text-xl text-gold">WILD TORO</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map(item => (
            <Link
              key={item.to}
              to={item.to}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all no-underline ${
                location.pathname === item.to
                  ? 'bg-bull-red/20 text-gold'
                  : 'text-white/80 hover:text-white hover:bg-white/5'
              }`}
            >
              {item.label}
            </Link>
          ))}

          {/* Articles Dropdown */}
          <div className="relative" onMouseEnter={() => setArticlesOpen(true)} onMouseLeave={() => setArticlesOpen(false)}>
            <button className="px-3 py-2 rounded-lg text-sm font-medium text-white/80 hover:text-white hover:bg-white/5 transition-all">
              📝 Makaleler ▾
            </button>
            {articlesOpen && (
              <div className="absolute top-full right-0 mt-1 w-56 glass rounded-xl py-2 shadow-2xl">
                {articleItems.map(item => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="block px-4 py-2 text-sm text-white/80 hover:text-gold hover:bg-white/5 transition-all no-underline"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-2xl text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden glass border-t border-white/10 px-4 py-4 space-y-1">
          {navItems.map(item => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 rounded-lg text-white/80 hover:text-gold hover:bg-white/5 no-underline"
            >
              {item.label}
            </Link>
          ))}
          <div className="border-t border-white/10 pt-2 mt-2">
            <p className="px-4 py-1 text-xs text-white/40 uppercase tracking-wider">Makaleler</p>
            {articleItems.map(item => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-2 text-sm text-white/70 hover:text-gold no-underline"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
