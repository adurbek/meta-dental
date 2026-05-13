import React from 'react'

const TELEGRAM_LINK = 'https://t.me/abdurakhmonov_add'

// Tooth SVG illustration (inline, no external dependency)
function ToothIllustration() {
  return (
    <svg
      viewBox="0 0 320 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-sm md:max-w-md drop-shadow-2xl"
    >
      {/* Glow */}
      <ellipse cx="160" cy="200" rx="130" ry="120" fill="url(#glowGrad)" opacity="0.35" />
      {/* Main tooth body */}
      <path
        d="M160 30 C110 30 65 70 65 120 C65 160 75 190 90 220 C108 256 118 310 160 310 C202 310 212 256 230 220 C245 190 255 160 255 120 C255 70 210 30 160 30 Z"
        fill="url(#toothGrad)"
        stroke="url(#strokeGrad)"
        strokeWidth="2"
      />
      {/* Root 1 */}
      <path
        d="M130 290 C128 320 122 340 116 350"
        stroke="url(#rootGrad)"
        strokeWidth="12"
        strokeLinecap="round"
      />
      {/* Root 2 */}
      <path
        d="M160 300 C160 325 160 340 160 352"
        stroke="url(#rootGrad)"
        strokeWidth="12"
        strokeLinecap="round"
      />
      {/* Root 3 */}
      <path
        d="M190 290 C192 320 198 340 204 350"
        stroke="url(#rootGrad)"
        strokeWidth="12"
        strokeLinecap="round"
      />
      {/* Shine */}
      <ellipse cx="125" cy="90" rx="22" ry="35" fill="white" opacity="0.3" transform="rotate(-20 125 90)" />
      <ellipse cx="140" cy="72" rx="8" ry="14" fill="white" opacity="0.25" transform="rotate(-20 140 72)" />
      {/* Smile line */}
      <path
        d="M110 140 C125 128 145 122 160 122 C175 122 195 128 210 140"
        stroke="rgba(0,76,202,0.3)"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      {/* Blue accent dots */}
      <circle cx="95" cy="160" r="5" fill="#004cca" opacity="0.4" />
      <circle cx="225" cy="160" r="5" fill="#004cca" opacity="0.4" />
      <circle cx="160" cy="55" r="4" fill="#0062ff" opacity="0.5" />

      {/* Defs */}
      <defs>
        <radialGradient id="glowGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#b4c5ff" />
          <stop offset="100%" stopColor="#f8f9ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="toothGrad" x1="80" y1="30" x2="240" y2="310" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#e8f0fe" />
          <stop offset="100%" stopColor="#dbe1ff" />
        </linearGradient>
        <linearGradient id="strokeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#b4c5ff" />
          <stop offset="100%" stopColor="#004cca" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id="rootGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dbe1ff" />
          <stop offset="100%" stopColor="#b4c5ff" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="hero-gradient relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute top-32 right-[5%] w-72 h-72 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-[3%] w-56 h-56 rounded-full bg-secondary/8 blur-3xl pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 py-16 w-full">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* ─── Text column ─────────────────────────────────────────────── */}
          <div className="space-y-6 reveal">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold">
              <span className="material-symbols-outlined filled text-[18px]">verified</span>
              21 yillik tajriba · Koreya texnologiyasi
            </div>

            {/* Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#0d1c2e] leading-[1.15] tracking-tight">
              Tishlaringizni{' '}
              <span className="text-primary">hech qanday og'riqsiz</span>{' '}
              davolash mumkin
            </h1>

            {/* Subtext */}
            <p className="text-lg text-[#424656] leading-relaxed max-w-lg">
              Koreya metodlari va eng zamonaviy uskunalar orqali professional
              davolash. Sizning tabassumingiz — bizning yutug'imiz.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href={TELEGRAM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary telegram-pulse inline-flex items-center justify-center gap-2 text-base"
              >
                <span className="material-symbols-outlined text-[20px]">send</span>
                Bepul konsultatsiyaga yozilish
              </a>
              <a
                href="tel:+998711234567"
                className="btn-outline inline-flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">call</span>
                Qo'ng'iroq qilish
              </a>
            </div>

            {/* Urgency notice */}
            <p className="flex items-center gap-2 text-sm font-semibold text-[#ba1a1a] bg-red-50 border border-red-100 rounded-xl px-4 py-3">
              <span className="material-symbols-outlined filled text-[18px]">warning</span>
              Kechasi tish og'rig'i qiynayaptimi? Kechiktirmang!
            </p>
          </div>

          {/* ─── Illustration column ─────────────────────────────────────── */}
          <div className="flex justify-center items-center reveal" style={{ transitionDelay: '0.2s' }}>
            <div className="relative">
              {/* Floating badges */}
              <div className="absolute -top-4 -left-6 bg-white rounded-2xl shadow-lg shadow-primary/10 px-4 py-3 flex items-center gap-2 z-10">
                <span className="material-symbols-outlined filled text-secondary text-[22px]">verified</span>
                <div>
                  <div className="text-xs text-[#424656] font-medium">Koreya sertifikati</div>
                  <div className="text-sm font-bold text-[#0d1c2e]">ISO 9001:2015</div>
                </div>
              </div>

              <div className="absolute -bottom-2 -right-6 bg-white rounded-2xl shadow-lg shadow-primary/10 px-4 py-3 flex items-center gap-2 z-10">
                <span className="material-symbols-outlined filled text-primary text-[22px]">groups</span>
                <div>
                  <div className="text-xs text-[#424656] font-medium">Mijozlar</div>
                  <div className="text-sm font-bold text-[#0d1c2e]">25.000+</div>
                </div>
              </div>

              <ToothIllustration />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
