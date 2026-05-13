import { useState, useEffect, useRef } from 'react'

/**
 * useCountUp
 * Element viewport'ga kirganda raqamni 0 dan target gacha animatsiya qiladi.
 * @param {number} target - Yetishi kerak bo'lgan raqam
 * @param {number} duration - Animatsiya davomiyligi (ms)
 * @param {string} suffix - Raqam yonidagi qo'shimcha ('+', ' yil', ...)
 */
export function useCountUp(target, duration = 2000, suffix = '') {
  const [count, setCount] = useState(0)
  const [hasStarted, setHasStarted] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true)
          observer.unobserve(node)
        }
      },
      { threshold: 0.4 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [hasStarted])

  useEffect(() => {
    if (!hasStarted) return

    let startTime = null
    const startValue = 0

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      // Easing: ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) {
        requestAnimationFrame(step)
      } else {
        setCount(target)
      }
    }

    requestAnimationFrame(step)
  }, [hasStarted, target, duration])

  return { ref, display: count.toLocaleString('uz-UZ') + suffix }
}

export default useCountUp
