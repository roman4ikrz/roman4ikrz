import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Clock, Copy, RefreshCw, Shield, Zap } from 'lucide-react'
import SpotlightCard from './SpotlightCard'
import { useTheme } from '../ThemeContext'
import { assessStrength, generatePassword, type GenOpts } from '../lib/password'
import { api } from '../lib/apiBase'

const toggles: { key: keyof Pick<GenOpts, 'upper' | 'lower' | 'digits' | 'symbols'>; label: string }[] = [
  { key: 'upper', label: 'A-Z' },
  { key: 'lower', label: 'a-z' },
  { key: 'digits', label: '0-9' },
  { key: 'symbols', label: '!@#' },
]

export default function Generator() {
  const { theme } = useTheme()
  const [opts, setOpts] = useState<GenOpts>({
    length: 20,
    upper: true,
    lower: true,
    digits: true,
    symbols: true,
  })
  const [password, setPassword] = useState('')
  const [copied, setCopied] = useState(false)
  const [spin, setSpin] = useState(false)

  const regenerate = () => {
    setSpin(true)
    const pw = generatePassword(opts)
    setPassword(pw)
    const strength = assessStrength(pw, opts)
    fetch(api('/api/stats'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ strong: strength.entropy >= 80 }),
    }).catch(() => {})
    setTimeout(() => setSpin(false), 500)
  }

  useEffect(() => {
    regenerate()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opts])

  const strength = useMemo(() => assessStrength(password, opts), [password, opts])
  const fill = ((opts.length - 6) / (40 - 6)) * 100

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(password)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* ignore */
    }
  }

  const toggleOpt = (key: (typeof toggles)[number]['key']) => {
    setOpts((p) => {
      const next = { ...p, [key]: !p[key] }
      if (!next.upper && !next.lower && !next.digits && !next.symbols) return p
      return next
    })
  }

  return (
    <SpotlightCard
      className="card-3d w-full max-w-full overflow-hidden rounded-3xl border shadow-2xl backdrop-blur-[2px]"
      style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
      spotColor={`${strength.color}22`}
    >
      <div className="relative w-full max-w-full overflow-hidden p-4 sm:p-7">
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -inset-px rounded-3xl blur-2xl"
          animate={{ opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ background: `radial-gradient(420px 220px at 30% 0%, ${strength.color}44, transparent 70%)` }}
        />

        <div className="relative mb-4 flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-2 font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
            ~/passgen $ gen --secure
          </span>
        </div>

        <div className="relative">
          <div
            className="flex min-w-0 items-center gap-2 rounded-2xl border px-3 py-3.5 sm:gap-3 sm:px-4 sm:py-4"
            style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
          >
            <div className="min-w-0 flex-1 overflow-x-auto">
              <AnimatePresence mode="popLayout">
                <motion.code
                  key={password}
                  initial={{ opacity: 0, filter: 'blur(1px)' }}
                  animate={{ opacity: 1, filter: 'blur(0px)' }}
                  transition={{ duration: 0.3 }}
                  className="block whitespace-nowrap font-mono text-base tracking-tight sm:text-xl"
                  style={{ color: 'var(--text)' }}
                >
                  {password || '—'}
                </motion.code>
              </AnimatePresence>
            </div>
            <motion.button
              onClick={regenerate}
              whileTap={{ scale: 0.85 }}
              className="shrink-0 rounded-xl p-2 transition hover:bg-white/10"
              style={{ color: 'var(--text-muted)' }}
              aria-label="Обновить"
            >
              <motion.span animate={{ rotate: spin ? 360 : 0 }} transition={{ duration: 0.5 }} className="block">
                <RefreshCw size={18} />
              </motion.span>
            </motion.button>
            <motion.button
              onClick={copy}
              whileTap={{ scale: 0.85 }}
              className="shrink-0 rounded-xl p-2 transition hover:bg-white/10"
              style={{ color: 'var(--text-muted)' }}
              aria-label="Копировать"
            >
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <motion.span
                    key="c"
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="block"
                    style={{ color: theme.accent3 }}
                  >
                    <Check size={18} />
                  </motion.span>
                ) : (
                  <motion.span key="x" initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }} className="block">
                    <Copy size={18} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>

          <AnimatePresence>
            {copied && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-2 text-center text-xs font-medium"
                style={{ color: theme.accent3 }}
              >
                Скопировано в буфер обмена
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-5">
            <div className="flex items-center justify-between text-sm">
              <motion.span key={strength.label} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="font-medium" style={{ color: strength.color }}>
                {strength.label}
              </motion.span>
              <span className="tabular-nums" style={{ color: 'var(--text-muted)' }}>
                {strength.entropy} бит
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full" style={{ background: 'var(--border)' }}>
              <motion.div
                className="relative h-full rounded-full"
                style={{ background: strength.color }}
                animate={{ width: `${strength.score}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              >
                <span className="shimmer-line absolute inset-0 rounded-full opacity-40" />
              </motion.div>
            </div>
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between text-sm" style={{ color: 'var(--text-muted)' }}>
              <span>Длина пароля</span>
              <motion.span key={opts.length} initial={{ scale: 1.3 }} animate={{ scale: 1 }} className="font-mono" style={{ color: 'var(--text)' }}>
                {opts.length}
              </motion.span>
            </div>
            <input
              type="range"
              min={6}
              max={40}
              value={opts.length}
              onChange={(e) => setOpts((p) => ({ ...p, length: Number(e.target.value) }))}
              onInput={(e) => setOpts((p) => ({ ...p, length: Number((e.target as HTMLInputElement).value) }))}
              className="relative z-20 mt-3 w-full max-w-full cursor-pointer"
              style={{
                accentColor: theme.accent,
                background: `linear-gradient(to right, ${theme.accent} ${fill}%, rgba(255,255,255,0.08) ${fill}%)`,
              }}
            />
          </div>

          <div className="mt-5 grid grid-cols-4 gap-2">
            {toggles.map((t) => {
              const on = opts[t.key]
              return (
                <motion.button
                  key={t.key}
                  onClick={() => toggleOpt(t.key)}
                  whileTap={{ scale: 0.94 }}
                  className="min-w-0 truncate rounded-xl border px-2 py-2.5 font-mono text-sm transition sm:px-3"
                  style={
                    on
                      ? {
                          borderColor: theme.accent,
                          background: `${theme.accent}1a`,
                          color: theme.accent,
                          boxShadow: `0 0 20px -6px ${theme.accent}`,
                        }
                      : { borderColor: 'var(--border)', background: 'var(--surface)', color: 'var(--text-muted)' }
                  }
                >
                  {t.label}
                </motion.button>
              )
            })}
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 text-[10px] uppercase tracking-wide sm:text-xs">
            {[
              { icon: <Clock size={14} />, k: 'Взлом', v: strength.crack },
              { icon: <Shield size={14} />, k: 'Утечки', v: 'Чисто' },
              { icon: <Zap size={14} />, k: 'Режим', v: 'локально' },
            ].map((x) => (
              <div
                key={x.k}
                className="min-w-0 rounded-xl border px-2 py-2.5 text-center"
                style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
              >
                <div className="mb-1 flex justify-center" style={{ color: theme.accent }}>
                  {x.icon}
                </div>
                <div className="truncate" style={{ color: 'var(--text-muted)' }}>
                  {x.k}
                </div>
                <div className="truncate font-medium normal-case" style={{ color: 'var(--text)' }}>
                  {x.v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SpotlightCard>
  )
}
