import React from 'react'

const TELEGRAM_LINK = 'https://t.me/abdurakhmonov_add'

const REASONS = [
  {
    icon: 'inventory_2',
    title: 'Keng assortiment',
    desc: 'Barcha turdagi tish davolash xizmatlari bir joyda — tejalgan vaqt va qulaylik.',
    color: 'bg-blue-50 text-primary',
  },
  {
    icon: 'clean_hands',
    title: 'Toza instrumentlar',
    desc: '100% sterillik va xavfsizlik kafolati. Har bir asbob ISO standartiga mos.',
    color: 'bg-emerald-50 text-secondary',
  },
  {
    icon: 'person_celebrate',
    title: 'Individual yondashuv',
    desc: 'Har bir mijoz uchun maxsus davolash rejasi ishlab chiqiladi.',
    color: 'bg-blue-50 text-primary',
  },
  {
    icon: 'history_edu',
    title: '21 yillik tajriba',
    desc: 'Yillar davomida sayqallangan professional mahorat va ishonchlilik.',
    color: 'bg-emerald-50 text-secondary',
  },
]

export default function WhyUs() {
  return (
    <section className="bg-[#e6eeff] py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-14 reveal">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <span className="material-symbols-outlined filled text-[16px]">star</span>
            Afzalliklarimiz
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0d1c2e] tracking-tight">
            Nima uchun bizni tanlashadi?
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {REASONS.map((r, i) => (
            <div
              key={i}
              className="glass-card p-6 rounded-2xl hover:shadow-xl hover:shadow-primary/8 transition-all duration-300 hover:-translate-y-1 reveal"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${r.color.split(' ')[0]}`}>
                <span className={`material-symbols-outlined filled text-2xl ${r.color.split(' ')[1]}`}>
                  {r.icon}
                </span>
              </div>
              <h3 className="font-bold text-lg text-[#0d1c2e] mb-2">{r.title}</h3>
              <p className="text-sm text-[#424656] leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center reveal">
          <a
            href={TELEGRAM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">send</span>
            Bepul konsultatsiyaga yozilish
          </a>
        </div>
      </div>
    </section>
  )
}
