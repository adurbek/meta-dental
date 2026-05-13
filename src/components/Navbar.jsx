import React, { useState, useEffect } from 'react'

// ─── Navigation links ───────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: 'Xizmatlar', href: '#xizmatlar' },
  { label: 'Biz haqimizda', href: '#haqimizda' },
  { label: 'Ishlarimiz', href: '#ishlarimiz' },
  { label: 'Mutaxassislar', href: '#mutaxassislar' },
  { label: 'FAQ', href: '#faq' },
]

const TELEGRAM_LINK = 'https://t.me/abdurakhmonov_add'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  // ─── Scroll shadow & active section tracking ────────────────────────────
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)

      // Active section detection
      const sections = NAV_LINKS.map((l) => l.href.replace('#', ''))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(sections[i])
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // ─── Smooth scroll handler ───────────────────────────────────────────────
  const handleNavClick = (e, href) => {
    e.preventDefault()
    setMobileOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-lg shadow-primary/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 h-20 flex items-center justify-between">
        {/* ─── Logo ───────────────────────────────────────────────────────── */}
        <a
          href="#"
          onClick={(e) => handleNavClick(e, '#')}
          className="flex items-center gap-2 group"
        >
          <span className="material-symbols-outlined filled text-primary text-3xl transition-transform duration-300 group-hover:scale-110">
            dentistry
          </span>
          <span className="text-xl font-extrabold text-primary tracking-tight">
            Meta Dental
          </span>
        </a>

        {/* ─── Desktop links ───────────────────────────────────────────────── */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`nav-link text-sm font-semibold tracking-wide transition-colors duration-200 cursor-pointer ${
                activeSection === link.href.replace('#', '')
                  ? 'text-primary active'
                  : 'text-[#424656] hover:text-primary'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* ─── CTA Button ─────────────────────────────────────────────────── */}
        <a
          href={TELEGRAM_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-2 btn-primary text-sm py-3 px-5"
        >
          <span className="material-symbols-outlined text-[18px]">send</span>
          Konsultatsiya
        </a>

        {/* ─── Mobile hamburger ───────────────────────────────────────────── */}
        <button
          className="md:hidden p-2 rounded-xl text-primary hover:bg-primary/10 transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          <span className="material-symbols-outlined text-[28px]">
            {mobileOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* ─── Mobile Menu ──────────────────────────────────────────────────── */}
      {mobileOpen && (
        <div className="md:hidden mobile-menu-enter bg-white/95 backdrop-blur-md border-t border-outline-variant shadow-xl">
          <div className="px-6 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  activeSection === link.href.replace('#', '')
                    ? 'bg-primary/10 text-primary'
                    : 'text-[#424656] hover:bg-primary/5 hover:text-primary'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={TELEGRAM_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 btn-primary text-center text-sm py-3"
            >
              Bepul konsultatsiya →
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
