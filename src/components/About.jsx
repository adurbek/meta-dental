import React from 'react'

const TELEGRAM_LINK = 'https://t.me/abdurakhmonov_add'

const FEATURES = [
  {
    icon: 'verified',
    title: 'Koreya texnologiyasi',
    desc: 'Eng zamonaviy uskunalar va xalqaro standartlar bilan ishlash.',
  },
  {
    icon: 'clean_hands',
    title: '100% sterillik',
    desc: 'Har bir asbob-uskuna maxsus sterilizatsiya jarayonidan o\'tadi.',
  },
  {
    icon: 'history_edu',
    title: '21 yillik tajriba',
    desc: 'Yillar davomida sayqallangan professional mahorat va bilim.',
  },
]

export default function About() {
  return (
    <section id="haqimizda" className="py-20 md:py-28 px-6 max-w-[1280px] mx-auto">
      <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* ─── Image ──────────────────────────────────────────────────────── */}
        <div className="order-2 md:order-1 reveal">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/10">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzXLvTApu_Typi-IzaueVJoqf5JnBNW5d-kPzKb_VHFB1DjW65WFMl1X4Mgd9RejgXW2cmuATddsquudTL0is2HktSKV7qiQnErolxXM5fVzRIX6XPeq4xTUGNiA37tsd2h4wc9tx8CmFvhhevmTruNtYK3smMN1s8q7Voq7oi1MFzYKUOfYf6_UQEdejhiN5tMf4kFP3bH0ZFPv2fxPsQRWxJdTfXFeW769IZw_Iz9Apk6l87geR2OmzYPVn0RGo_9i88IkHlsQ"
              alt="Meta Dental jamoasi"
              className="w-full aspect-video object-cover"
              onError={(e) => {
                e.target.src = ''
                e.target.style.display = 'none'
              }}
            />
            {/* Overlay badge */}
            <div className="absolute bottom-5 left-5 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-lg flex items-center gap-3">
              <span className="material-symbols-outlined filled text-primary text-2xl">
                business_center
              </span>
              <div>
                <div className="text-xs text-[#424656] font-medium">Tashkent shahri</div>
                <div className="text-sm font-bold text-[#0d1c2e]">Yunusobod tumani</div>
              </div>
            </div>
          </div>
        </div>

        {/* ─── Text ───────────────────────────────────────────────────────── */}
        <div className="order-1 md:order-2 space-y-6 reveal" style={{ transitionDelay: '0.15s' }}>
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-semibold">
            <span className="material-symbols-outlined filled text-[16px]">info</span>
            Biz haqimizda
          </div>

          <h2 className="text-3xl md:text-4xl font-extrabold text-primary leading-tight tracking-tight">
            Sizning sogʻlom tabassumingiz — bizning asosiy maqsadimiz
          </h2>

          <p className="text-base md:text-lg text-[#424656] leading-relaxed">
            Meta Dental — og'riqsiz va yuqori sifatli stomatologiya xizmatlarini taqdim
            etishga ixtisoslashgan klinika. 21 yillik tajribaga ega bo'lgan klinikamiz
            stomatologiyaning barcha yo'nalishlarida keng xizmat ko'rsatadi.
          </p>

          {/* Feature list */}
          <div className="space-y-4 pt-2">
            {FEATURES.map((f, i) => (
              <div
                key={i}
                className="flex items-start gap-4 reveal"
                style={{ transitionDelay: `${(i + 1) * 100}ms` }}
              >
                <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center">
                  <span className="material-symbols-outlined filled text-primary text-xl">{f.icon}</span>
                </div>
                <div>
                  <div className="font-bold text-[#0d1c2e] text-base">{f.title}</div>
                  <div className="text-sm text-[#424656] mt-0.5">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <a
            href={TELEGRAM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2 mt-2"
          >
            <span className="material-symbols-outlined text-[18px]">send</span>
            Bepul konsultatsiyaga yozilish
          </a>
        </div>
      </div>
    </section>
  )
}
