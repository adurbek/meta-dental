import React, { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import About from './components/About'
import WhyUs from './components/WhyUs'
import Services from './components/Services'
import Portfolio from './components/Portfolio'
import Experts from './components/Experts'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import { useScrollReveal } from './hooks/useScrollReveal'

/**
 * App — Meta Dental klinika veb-sayti
 *
 * Tuzilma:
 *   Navbar         → Navigatsiya (sticky, mobile hamburger)
 *   Hero           → Asosiy sahifa (CTA, tish illustratsiya)
 *   Stats          → Raqamlar (25k mijoz, 21 yil, 8 nafar...)
 *   About          → Klinika haqida
 *   WhyUs          → Nima uchun biz?
 *   Services       → Xizmatlar
 *   Portfolio      → Ishlarimiz (before/after)
 *   Experts        → Mutaxassislar (8 nafar)
 *   Testimonials   → Mijozlar fikrlari (video)
 *   FAQ            → Ko'p so'raladigan savollar
 *   Footer         → Kontakt, havolalar
 */
export default function App() {
  // Scroll viewport trigger — .reveal → .visible
  useScrollReveal()

  return (
    <div className="font-manrope antialiased">
      <Navbar />

      <main>
        <Hero />
        <Stats />
        <About />
        <WhyUs />
        <Services />
        <Portfolio />
        <Experts />
        <Testimonials />
        <FAQ />
      </main>

      <Footer />
    </div>
  )
}
