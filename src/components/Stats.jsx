import React from 'react'
import { useCountUp } from '../hooks/useCountUp'

// ─── Individual stat item with count-up ────────────────────────────────────
function StatItem({ target, suffix, label, delay = 0, bordered = false }) {
  const { ref, display } = useCountUp(target, 2000, suffix)

  return (
    <div
      ref={ref}
      className={`text-center py-6 px-4 reveal ${bordered ? 'border-l border-[#c2c6d9]' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="text-3xl md:text-4xl font-extrabold text-primary stat-number tracking-tight">
        {display}
      </div>
      <div className="mt-2 text-sm font-semibold text-[#424656] leading-tight">
        {label}
      </div>
    </div>
  )
}

// ─── Stats data ─────────────────────────────────────────────────────────────
const STATS = [
  { target: 25000, suffix: '+', label: "Da'vo topgan mijozlar", delay: 0 },
  { target: 21, suffix: ' yil', label: 'Professional tajriba', delay: 100, bordered: true },
  { target: 8, suffix: ' nafar', label: 'Malakali mutaxassis', delay: 200, bordered: true },
  { target: 10, suffix: ' yil', label: 'Kafolatgacha', delay: 300, bordered: true },
]

export default function Stats() {
  return (
    <section className="bg-[#eff4ff] border-y border-[#c2c6d9]">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {STATS.map((stat, i) => (
            <StatItem key={i} {...stat} />
          ))}
        </div>
      </div>
    </section>
  )
}
