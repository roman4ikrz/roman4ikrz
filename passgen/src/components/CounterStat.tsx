import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

export default function CounterStat({
  value,
  label,
  suffix = '',
}: {
  value: number | null
  label: string
  suffix?: string
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView || value == null) return
    const duration = 1600
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplay(Math.round(value * eased))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 10, filter: 'blur(1px)' }}
      animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
      transition={{ duration: 0.55 }}
    >
      <div className="text-xl font-semibold tracking-tight tabular-nums sm:text-2xl" style={{ color: 'var(--text)' }}>
        {value == null ? '—' : display.toLocaleString('ru-RU')}
        {suffix}
      </div>
      <div className="text-[11px] sm:text-xs" style={{ color: 'var(--text-muted)' }}>
        {label}
      </div>
    </motion.div>
  )
}
