import React from 'react'

const TELEGRAM_LINK = 'https://t.me/abdurakhmonov_add'

const SERVICES = [
  {
    icon: 'cleaning_services',
    title: 'Tish tozalash',
    price: "100,000 – 300,000 so'm",
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAxfzX3pskpwqqy32-K63fX3sdf80UAJSRqDOHAV5FF-qSMstXV4_EvRs5FrB_87J8k_72Cdmlzh-uvKpEEUUJ6VSjZc8krmHcSykhUOPA66eU7TobTuJT5EbOndMKwkyuF0LDDKyRwtLEseiZwmwkzXjqKvLtPmuv0hw2IjYJz8zk5tIuaJ5BqIGOc7h1JjgMZMrLaNHcoAehnYzwa36zB00HPK72RAwxT-ZFyC0MIMfuS6FM9J7fqreKVUqm7TbZnwjbmqAlYNg',
    desc: 'Ultratovush yordamida professional tish yuzini tozalash.',
  },
  {
    icon: 'dentistry',
    title: 'Plomba qo\'yish',
    price: "200,000 – 500,000 so'm",
    desc: 'Zamonaviy kompozit materiallar bilan estetik plomba.',
  },
  {
    icon: 'health_and_safety',
    title: 'Implantatsiya',
    price: "3,000,000+ so'm",
    desc: 'Koreya implantlari bilan uzoq muddatli kafolatli davolash.',
  },
  {
    icon: 'radiology',
    title: 'Tish sug\'urish',
    price: "150,000 – 400,000 so'm",
    desc: 'Og\'riqsiz anesteziya bilan tez va xavfsiz sug\'urish.',
  },
  {
    icon: 'shield',
    title: 'Kariesni davolash',
    price: "250,000 – 600,000 so'm",
    desc: 'Erta bosqichda aniqlash va sifatli davolash.',
  },
  {
    icon: 'child_care',
    title: 'Bolalar stomatologiyasi',
    price: "100,000+ so'm",
    desc: 'Bolalar uchun maxsus muloyim yondashuv va qo\'rquvsiz davolash.',
  },
]

// ─── Single service card ─────────────────────────────────────────────────────
function ServiceCard({ service, delay }) {
  return (
    <div
      className="service-card bg-white rounded-3xl overflow-hidden shadow-sm border border-[#c2c6d9] reveal"
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Image / icon area */}
      <div className="h-44 overflow-hidden bg-[#e6eeff] flex items-center justify-center relative">
        {service.image ? (
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.style.display = 'none'
              e.target.nextSibling.style.display = 'flex'
            }}
          />
        ) : null}
        <div
          className={`absolute inset-0 flex items-center justify-center ${service.image ? 'hidden' : 'flex'}`}
        >
          <span className="material-symbols-outlined filled text-primary text-[52px]">
            {service.icon}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        <h3 className="font-bold text-lg text-[#0d1c2e]">{service.title}</h3>
        <p className="text-sm text-[#424656] leading-relaxed">{service.desc}</p>
        <p className="font-extrabold text-primary text-xl">{service.price}</p>
        <a
          href={TELEGRAM_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline w-full block text-center text-sm py-2.5"
        >
          Qabulga yozilish
        </a>
      </div>
    </div>
  )
}

export default function Services() {
  return (
    <section id="xizmatlar" className="py-20 md:py-28 px-6 max-w-[1280px] mx-auto">
      {/* Header */}
      <div className="mb-12 reveal">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
          <span className="material-symbols-outlined filled text-[16px]">medical_services</span>
          Xizmatlar
        </div>
        <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight">
          Xizmatlarimiz
        </h2>
        <p className="mt-3 text-base md:text-lg text-[#424656]">
          Bizda har bir xizmatimiz uchun keng assortiment mavjud
        </p>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((s, i) => (
          <ServiceCard key={i} service={s} delay={i * 70} />
        ))}
      </div>
    </section>
  )
}
