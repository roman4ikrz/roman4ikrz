import { useEffect, useRef } from 'react'
import { useTheme } from '../ThemeContext'
import { useIsMobile } from '../lib/useIsMobile'

const MOTIFS = [
  '🔒', '🔑', '🛡', '✱', '✲', '✧', '#', '≡', '≈',
  '</>', '{}', '=>', '&&', '::', '$', '@', '%', '&',
  '0x', 'SHA', 'AES', '256', 'key', 'pw', '·', '•', '*',
]

interface Motif {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  alpha: number
  pulse: number
  phase: number
  text: string
  depth: number
}

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { theme } = useTheme()
  const themeRef = useRef(theme)
  themeRef.current = theme
  const isMobile = useIsMobile()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let dpr = 1
    let raf = 0
    let last = 0
    const fps = isMobile ? 30 : 60
    const frameMs = 1000 / fps

    const mouse = { x: -9999, y: -9999, sx: 0, sy: 0 }
    let scrollY = window.scrollY
    const motifs: Motif[] = []

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = isMobile ? Math.min(24, Math.floor((w * h) / 28000)) : Math.min(70, Math.floor((w * h) / 18000))
      motifs.length = 0
      for (let i = 0; i < count; i++) {
        motifs.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.15,
          vy: -(Math.random() * 0.25 + 0.08),
          size: Math.random() * (isMobile ? 12 : 16) + 10,
          alpha: Math.random() * 0.14 + 0.08,
          pulse: Math.random() * Math.PI * 2,
          phase: Math.random() * Math.PI * 2,
          text: MOTIFS[Math.floor(Math.random() * MOTIFS.length)],
          depth: Math.random() * 0.7 + 0.3,
        })
      }
    }

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    const onScroll = () => {
      scrollY = window.scrollY
    }

    const coldFor = () => {
      const t = themeRef.current
      if (t.id === 'light') return 'rgba(70,95,140,'
      if (t.id === 'kali') return 'rgba(120,180,255,'
      return 'rgba(165,190,230,'
    }

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw)
      if (now - last < frameMs) return
      last = now

      ctx.clearRect(0, 0, w, h)
      const cold = coldFor()
      mouse.sx += (mouse.x - mouse.sx) * 0.06
      mouse.sy += (mouse.y - mouse.sy) * 0.06

      for (const m of motifs) {
        m.pulse += 0.02
        m.phase += 0.008
        m.x += m.vx * m.depth
        m.y += m.vy * m.depth
        if (!isMobile) {
          m.x += Math.sin(m.phase) * 0.15
        }
        if (m.y < -40) {
          m.y = h + 40
          m.x = Math.random() * w
        }
        if (m.x < -40) m.x = w + 40
        if (m.x > w + 40) m.x = -40

        const parallaxX = isMobile ? 0 : (mouse.sx - w / 2) * 0.008 * m.depth
        const parallaxY = isMobile ? scrollY * 0.02 * m.depth : scrollY * 0.04 * m.depth + (mouse.sy - h / 2) * 0.006 * m.depth
        const a = m.alpha * (0.75 + Math.sin(m.pulse) * 0.25)

        ctx.save()
        ctx.translate(m.x + parallaxX, m.y - (parallaxY % (h + 80)))
        if (!isMobile) ctx.rotate(Math.sin(m.phase) * 0.08)
        ctx.font = `${m.size}px 'JetBrains Mono', monospace`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillStyle = `${cold}${a})`
        ctx.fillText(m.text, 0, 0)
        ctx.restore()
      }
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMove)
    window.addEventListener('scroll', onScroll, { passive: true })

    if (reduced) {
      ctx.clearRect(0, 0, w, h)
      // static sprinkle
      for (const m of motifs.slice(0, 12)) {
        ctx.font = `${m.size}px 'JetBrains Mono', monospace`
        ctx.fillStyle = `${coldFor()}${m.alpha})`
        ctx.fillText(m.text, m.x, m.y)
      }
    } else {
      raf = requestAnimationFrame(draw)
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [isMobile])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
      style={{ opacity: theme.id === 'light' ? 0.5 : 0.78 }}
    />
  )
}
