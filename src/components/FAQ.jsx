import React, { useState } from 'react'

const FAQ_ITEMS = [
  {
    q: 'Davolash jarayoni og\'riqli bo\'ladimi?',
    a: 'Yo\'q. Biz Koreya metodlari va yuqori sifatli anesteziya preparatlaridan foydalanamiz. Aksariyat bemorlarimiz davolash paytida hech qanday og\'riq sezmaydilar.',
  },
  {
    q: 'Birinchi konsultatsiya bepulmi?',
    a: 'Ha, birinchi konsultatsiya mutlaqo bepul. Telegram orqali ro\'yxatdan o\'ting va qulay vaqtni tanlang.',
  },
  {
    q: 'Implant o\'rnatish qancha vaqt oladi?',
    a: 'Bitta implant o\'rnatish jarayoni odatda 30–60 daqiqa davom etadi. To\'liq tiklanish 3–6 oyni tashkil etishi mumkin.',
  },
  {
    q: 'Qanday kafolatlar beriladi?',
    a: 'Ishlarga qarab 2 yildan 10 yilgacha kafolat beramiz. Implantlar uchun alohida uzoq muddatli kafolat mavjud.',
  },
  {
    q: 'Bolalar qabul qilinadi mı?',
    a: 'Ha, bolalar stomatologiyasi bizning asosiy yo\'nalishlarimizdan biri. 3 yoshdan boshlab bolalarni qabul qilamiz va ular uchun maxsus yondashuv qo\'llaymiz.',
  },
  {
    q: 'To\'lov qanday amalga oshiriladi?',
    a: 'Naqd pul, bank kartasi (Uzcard, Humo), va muddatli to\'lov imkoniyati mavjud.',
  },
]

function FaqItem({ item, index }) {
  const [open, setOpen] = useState(false)

  return (
    <div
      className="border border-[#c2c6d9] rounded-2xl overflow-hidden reveal"
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left bg-white hover:bg-[#eff4ff] transition-colors duration-200"
      >
        <span className="font-semibold text-base text-[#0d1c2e] pr-4">{item.q}</span>
        <span
          className={`material-symbols-outlined text-primary text-xl flex-shrink-0 transition-transform duration-300 ${
            open ? 'rotate-180' : ''
          }`}
        >
          expand_more
        </span>
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? 'max-h-40' : 'max-h-0'
        }`}
      >
        <p className="px-5 pb-4 pt-1 text-sm text-[#424656] leading-relaxed">
          {item.a}
        </p>
      </div>
    </div>
  )
}

export default function FAQ() {
  return (
    <section id="faq" className="py-20 md:py-28 px-6 max-w-[1280px] mx-auto">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 reveal">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <span className="material-symbols-outlined filled text-[16px]">help</span>
            FAQ
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0d1c2e] tracking-tight">
            Ko'p so'raladigan savollar
          </h2>
        </div>

        {/* Items */}
        <div className="space-y-3">
          {FAQ_ITEMS.map((item, i) => (
            <FaqItem key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
