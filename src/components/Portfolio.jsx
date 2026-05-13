import React from 'react'

const WORKS = [
  { tag: 'Implantatsiya', label: 'Implant o\'rnatish' },
  { tag: 'Vinirlar', label: 'Estetik vinirlar' },
  { tag: 'Braketlar', label: 'Ortodontik davolash' },
  { tag: 'Tish tozalash', label: 'Professional gigiyena' },
  { tag: 'Protezlash', label: 'Sovuq protez' },
  { tag: 'Karies', label: 'Murakkab karies' },
]

// Placeholder "before/after" card
function WorkCard({ work, delay }) {
  return (
    <div
      className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-[#233144] reveal"
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10" />

      {/* Placeholder visual */}
      <div className="w-full h-full flex items-center justify-center">
        <span className="material-symbols-outlined filled text-white/20 text-[64px]">
          dentistry
        </span>
      </div>

      {/* Before / After labels */}
      <div className="absolute top-0 left-0 right-0 flex z-20">
        <div className="flex-1 py-2 text-center text-xs font-bold text-white/70 uppercase tracking-widest">
          Oldin
        </div>
        <div className="w-px bg-white/20" />
        <div className="flex-1 py-2 text-center text-xs font-bold text-white/70 uppercase tracking-widest">
          Keyin
        </div>
      </div>

      {/* Divider */}
      <div className="absolute top-0 bottom-0 left-1/2 w-px bg-white/25 z-20" />

      {/* Tag */}
      <div className="absolute bottom-4 left-4 z-20">
        <span className="bg-secondary text-white px-3 py-1 rounded-full text-xs font-semibold tracking-wide">
          {work.tag}
        </span>
      </div>
      <div className="absolute bottom-4 right-4 z-20 text-white/80 text-xs font-medium">
        {work.label}
      </div>
    </div>
  )
}

export default function Portfolio() {
  return (
    <section id="ishlarimiz" className="bg-[#233144] py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Header */}
        <div className="mb-12 reveal">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <span className="material-symbols-outlined filled text-[16px]">photo_library</span>
            Portfolio
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Bizning ishlar
          </h2>
          <p className="mt-3 text-base text-white/60">
            21 yildan beri 25.000+ mijozlarimizga sog'lom tishlar bilan yashashi uchun yordam berdik
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {WORKS.map((w, i) => (
            <WorkCard key={i} work={w} delay={i * 70} />
          ))}
        </div>
      </div>
    </section>
  )
}
