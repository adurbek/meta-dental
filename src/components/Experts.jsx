import React from 'react'

const TELEGRAM_LINK = 'https://t.me/abdurakhmonov_add'

// ─── Doctors data ────────────────────────────────────────────────────────────
const EXPERTS = [
  {
    name: 'Vahob Abdurasulov',
    role: 'Ortoped stomatolog, implantolog',
    exp: '5 yillik tajriba',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2IOJTyNxDcw1izphQz6TVN4FCt1QC6cyanzpBpoRfqIt_kWQZC7Oh1Hfz2_h7UXcLW0WTiEwTuZa9T1rZBZ-8mznjMSr-RxfVdUlBvGFCb61yqPgmhyzOiX0R3V4UWlruVgtooqD-oe6VOYkDfadJPJ6pYtpMO4pmMPWyx4hRJHyvbCmTKnUHB0Pj9DoWuf-viVOXwO8DZ0wNHRljXJkVJfN-Io-itFC0SiEzVdAPSD2LKiwrSymSuuoGKBVDAEcVEI6Q80dWcA',
  },
  {
    name: 'Dilnoza Yusupova',
    role: 'Terapevt stomatolog',
    exp: '7 yillik tajriba',
  },
  {
    name: 'Jasur Mirzayev',
    role: 'Ortodont',
    exp: '6 yillik tajriba',
  },
  {
    name: 'Malika Karimova',
    role: 'Pediatrik stomatolog',
    exp: '4 yillik tajriba',
  },
  {
    name: 'Sherzod Nazarov',
    role: 'Xirurg stomatolog',
    exp: '9 yillik tajriba',
  },
  {
    name: 'Nilufar Raximova',
    role: 'Gingivolog',
    exp: '5 yillik tajriba',
  },
  {
    name: 'Bobur Xoliqov',
    role: 'Endodontist',
    exp: '8 yillik tajriba',
  },
  {
    name: 'Zulfiya To\'rayeva',
    role: 'Estetik stomatolog',
    exp: '6 yillik tajriba',
  },
]

// ─── Single expert card ──────────────────────────────────────────────────────
function ExpertCard({ expert, delay }) {
  return (
    <div
      className="expert-card bg-white rounded-3xl overflow-hidden shadow-sm border border-[#c2c6d9] hover:shadow-xl hover:shadow-primary/10 transition-all duration-400 reveal"
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Photo */}
      <div className="aspect-[4/5] overflow-hidden bg-[#e6eeff] flex items-center justify-center">
        {expert.image ? (
          <img
            src={expert.image}
            alt={expert.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.style.display = 'none'
              e.target.nextSibling.style.display = 'flex'
            }}
          />
        ) : null}
        <div
          className={`w-full h-full items-center justify-center ${expert.image ? 'hidden' : 'flex'}`}
        >
          <span className="material-symbols-outlined filled text-primary/30 text-[80px]">
            person
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4 space-y-1">
        <h3 className="font-bold text-base text-[#0d1c2e]">{expert.name}</h3>
        <p className="text-xs font-semibold text-primary leading-tight">{expert.role}</p>
        <p className="text-xs text-[#424656]">{expert.exp}</p>
        <a
          href={TELEGRAM_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline block w-full text-center text-xs py-2 mt-2"
        >
          Qabulga yozilish
        </a>
      </div>
    </div>
  )
}

export default function Experts() {
  return (
    <section id="mutaxassislar" className="py-20 md:py-28 px-6 max-w-[1280px] mx-auto">
      {/* Header */}
      <div className="text-center mb-14 reveal">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
          <span className="material-symbols-outlined filled text-[16px]">groups</span>
          Jamoamiz
        </div>
        <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight">
          Mutaxassislarimiz
        </h2>
        <p className="mt-3 text-base text-[#424656]">
          8 nafar professional mutaxassis sizning xizmatingizda
        </p>
      </div>

      {/* Grid — 2 columns on mobile, 4 on desktop */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {EXPERTS.map((e, i) => (
          <ExpertCard key={i} expert={e} delay={i * 60} />
        ))}
      </div>
    </section>
  )
}
