import React from 'react'

const TELEGRAM_LINK = 'https://t.me/abdurakhmonov_add'

const QUICK_LINKS = [
  { label: 'Xizmatlar', href: '#xizmatlar' },
  { label: 'Biz haqimizda', href: '#haqimizda' },
  { label: 'Ishlarimiz', href: '#ishlarimiz' },
  { label: 'Mutaxassislar', href: '#mutaxassislar' },
  { label: 'FAQ', href: '#faq' },
]

const SOCIAL = [
  { icon: 'send', label: 'Telegram', href: TELEGRAM_LINK },
  { icon: 'photo_camera', label: 'Instagram', href: '#' },
  { icon: 'play_circle', label: 'YouTube', href: '#' },
]

export default function Footer() {
  const handleNavClick = (e, href) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <footer className="bg-white border-t border-[#c2c6d9]">
      {/* CTA strip */}
      <div className="bg-primary">
        <div className="max-w-[1280px] mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-5">
          <div>
            <h3 className="text-xl font-extrabold text-white mb-1">
              Bepul konsultatsiya oling!
            </h3>
            <p className="text-white/70 text-sm">
              Telegram orqali yozing — javob 5 daqiqada.
            </p>
          </div>
          <a
            href={TELEGRAM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 bg-white text-primary font-extrabold px-8 py-3.5 rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[20px]">send</span>
            Telegram orqali yozish
          </a>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-[1280px] mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined filled text-primary text-3xl">dentistry</span>
              <span className="text-xl font-extrabold text-primary tracking-tight">Meta Dental</span>
            </div>
            <p className="text-sm text-[#424656] leading-relaxed max-w-xs">
              Sizning tabassumingiz — bizning yutug'imiz. 21 yillik tajriba bilan
              xizmatingizdamiz.
            </p>
            <div className="flex gap-3">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-xl bg-[#e6eeff] text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-200"
                >
                  <span className="material-symbols-outlined filled text-[18px]">{s.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-4">
            <h4 className="font-bold text-[#0d1c2e] text-base">Tezkor havolalar</h4>
            <ul className="space-y-2">
              {QUICK_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    onClick={(e) => handleNavClick(e, l.href)}
                    className="text-sm text-[#424656] hover:text-primary transition-colors duration-200 cursor-pointer flex items-center gap-1"
                  >
                    <span className="material-symbols-outlined text-[14px] text-primary/50">chevron_right</span>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-bold text-[#0d1c2e] text-base">Bog'lanish</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-[#424656]">
                <span className="material-symbols-outlined filled text-primary text-[20px]">call</span>
                <a href="tel:+998711234567" className="hover:text-primary transition-colors">
                  +998 71 123 45 67
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-[#424656]">
                <span className="material-symbols-outlined filled text-primary text-[20px] mt-0.5">location_on</span>
                <span>Toshkent shahri, Yunusobod tumani</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-[#424656]">
                <span className="material-symbols-outlined filled text-primary text-[20px]">schedule</span>
                <span>Dush–Shan: 9:00 – 20:00</span>
              </li>
              <li>
                <a
                  href={TELEGRAM_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-primary hover:text-white transition-all duration-200"
                >
                  <span className="material-symbols-outlined filled text-[18px]">send</span>
                  @abdurakhmonov_add
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#c2c6d9] py-5 px-6 text-center text-xs text-[#424656]">
        © {new Date().getFullYear()} Meta Dental. Barcha huquqlar himoyalangan.
      </div>
    </footer>
  )
}
