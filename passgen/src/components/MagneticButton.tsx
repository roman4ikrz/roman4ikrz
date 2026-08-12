import { useRef, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useIsMobile } from '../lib/useIsMobile'

export default function MagneticButton({
  children,
  className = '',
  style,
  href,
  onClick,
}: {
  children: ReactNode
  className?: string
  style?: CSSProperties
  href?: string
  onClick?: () => void
}) {
  const isMobile = useIsMobile()
  const ref = useRef<HTMLAnchorElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 280, damping: 18 })
  const sy = useSpring(y, { stiffness: 280, damping: 18 })

  const onMove = (e: MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    x.set((e.clientX - rect.left - rect.width / 2) * 0.28)
    y.set((e.clientY - rect.top - rect.height / 2) * 0.28)
  }
  const onLeave = () => {
    x.set(0)
    y.set(0)
  }

  if (isMobile || !href) {
    if (href) {
      return (
        <a href={href} className={className} style={style} onClick={onClick}>
          {children}
        </a>
      )
    }
    return (
      <button type="button" className={className} style={style} onClick={onClick}>
        {children}
      </button>
    )
  }

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy, ...style }}
      className={className}
      onClick={onClick}
    >
      {children}
    </motion.a>
  )
}
