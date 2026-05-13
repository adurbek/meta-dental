import React from 'react'

const REVIEWS = [
  { name: 'Mijoz fikri 1', label: 'Implantatsiya', color: 'from-blue-900' },
  { name: 'Mijoz fikri 2', label: 'Karies davolash', color: 'from-slate-900' },
  { name: 'Mijoz fikri 3', label: 'Vinir', color: 'from-indigo-900' },
  { name: 'Mijoz fikri 4', label: 'Braket', color: 'from-blue-900' },
]

export default function Testimonials() {
  return (
    <section className="bg-[#eff4ff] py-20 md:py-28 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12 reveal">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <span className="material-symbols-outlined filled text-[16px]">thumb_up</span>
            Sharhlar
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0d1c2e] tracking-tight">
            Mijozlarimiz fikrlari
          </h2>
          <p className="mt-3 text-base text-[#424656]">
            Biz haqimizda mijozlarimizdan eshiting
          </p>
        </div>

        {/* Horizontal scroll */}
        <div className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory reveal">
          {REVIEWS.map((r, i) => (
            <div
              key={i}
              className={`min-w-[300px] md:min-w-[440px] aspect-video bg-gradient-to-br ${r.color} to-gray-900 rounded-3xl flex items-center justify-center snap-center relative overflow-hidden flex-shrink-0 cursor-pointer group`}
            >
              {/* Glow circle */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors duration-300" />
              </div>

              {/* Play button */}
              <span className="material-symbols-outlined filled text-white/80 text-[56px] z-10 group-hover:scale-110 transition-transform duration-300">
                play_circle
              </span>

              {/* Bottom info */}
              <div className="absolute bottom-4 left-4">
                <span className="bg-white/20 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                  {r.label}
                </span>
              </div>
              <div className="absolute bottom-4 right-4 text-white/60 text-xs">
                YouTube
              </div>

              {/* Top watermark */}
              <div className="absolute top-4 left-4 flex items-center gap-1.5 text-white/40 text-xs">
                <span className="material-symbols-outlined text-[14px]">play_arrow</span>
                {r.name}
              </div>
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        <p className="text-center mt-4 text-xs text-[#424656] flex items-center justify-center gap-1">
          <span className="material-symbols-outlined text-[14px]">swipe</span>
          Chapga-o'ngga suring
        </p>
      </div>
    </section>
  )
}
