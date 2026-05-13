import { useEffect, useRef } from 'react'

/**
 * useScrollReveal
 * Har bir element viewport'ga kirganida .reveal klassiga .visible qo'shadi.
 * Bu animatsiyalarni ishga tushiradi.
 */
export function useScrollReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            // Bir marta ko'rsatilgandan keyin kuzatishni to'xtatamiz
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )

    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])
}

export default useScrollReveal
