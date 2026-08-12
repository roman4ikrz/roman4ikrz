import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useIsMobile } from '../lib/useIsMobile'

type Variant = 'up' | 'left' | 'right' | 'scale' | 'fade'

export default function Reveal({
  children,
  delayFactor = 0,
  distance = 48,
  variant = 'up',
  className = '',
}: {
  children: ReactNode
  delayFactor?: number
  distance?: number
  variant?: Variant
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isMobile = useIsMobile()
  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const delay = Math.min(0.12, delayFactor * 0.03)
  const inStart = 0.05 + delay
  const inEnd = 0.22 + delay
  const outStart = 0.78
  const outEnd = 0.95

  const rawOpacity = useTransform(scrollYProgress, [inStart, inEnd, outStart, outEnd], [0, 1, 1, 0.55])
  const rawBlur = useTransform(scrollYProgress, [inStart, inEnd, outStart, outEnd], [1.5, 0, 0, 0.6])
  const filter = useTransform(rawBlur, (b) => `blur(${b}px)`)

  const dist = isMobile ? distance * 0.5 : distance
  const yUp = useTransform(scrollYProgress, [inStart, inEnd, outStart, outEnd], [dist, 0, 0, -dist * 0.45])
  const xLeft = useTransform(scrollYProgress, [inStart, inEnd, outStart, outEnd], [-dist, 0, 0, dist * 0.35])
  const xRight = useTransform(scrollYProgress, [inStart, inEnd, outStart, outEnd], [dist, 0, 0, -dist * 0.35])
  const scale = useTransform(scrollYProgress, [inStart, inEnd, outStart, outEnd], [0.94, 1, 1, 0.97])

  const opacity = useSpring(rawOpacity, { stiffness: 120, damping: 28, mass: 0.4 })
  const y = useSpring(yUp, { stiffness: 120, damping: 28, mass: 0.4 })
  const xL = useSpring(xLeft, { stiffness: 120, damping: 28, mass: 0.4 })
  const xR = useSpring(xRight, { stiffness: 120, damping: 28, mass: 0.4 })
  const sc = useSpring(scale, { stiffness: 120, damping: 28, mass: 0.4 })

  if (reduced) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    )
  }

  const style =
    variant === 'left'
      ? { opacity, x: xL, filter, willChange: 'transform, opacity, filter' as const }
      : variant === 'right'
        ? { opacity, x: xR, filter, willChange: 'transform, opacity, filter' as const }
        : variant === 'scale'
          ? { opacity, scale: sc, filter, willChange: 'transform, opacity, filter' as const }
          : variant === 'fade'
            ? { opacity, filter, willChange: 'opacity, filter' as const }
            : { opacity, y, filter, willChange: 'transform, opacity, filter' as const }

  return (
    <motion.div ref={ref} className={className} style={style}>
      {children}
    </motion.div>
  )
}
