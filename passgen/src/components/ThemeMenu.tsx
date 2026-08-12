import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Palette, X } from 'lucide-react'
import { useTheme } from '../ThemeContext'
import { THEMES, THEME_ORDER } from '../themes'

export default function ThemeMenu() {
  const { theme, themeId, setTheme } = useTheme()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <motion.button
        onClick={() => setOpen(true)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-5 right-5 z-[70] flex h-11 w-11 items-center justify-center rounded-full border shadow-lg backdrop-blur-[2px] sm:bottom-6 sm:right-6"
        style={{
          borderColor: 'var(--border)',
          background: 'var(--surface)',
          color: theme.accent,
        }}
        aria-label="Оформление"
      >
        <Palette size={18} />
      </motion.button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[80] bg-black/50"
              onClick={() => setOpen(false)}
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 280, damping: 30 }}
              className="fixed inset-y-0 right-0 z-[90] flex w-full max-w-md flex-col border-l backdrop-blur-[3px]"
              style={{ borderColor: 'var(--border)', background: 'color-mix(in srgb, var(--bg) 92%, transparent)' }}
            >
              <div className="flex items-center justify-between border-b px-5 py-4" style={{ borderColor: 'var(--border)' }}>
                <div>
                  <div className="text-sm font-medium uppercase tracking-[0.18em]" style={{ color: theme.accent }}>
                    Оформление
                  </div>
                  <div className="mt-0.5 text-lg font-semibold" style={{ color: 'var(--text)' }}>
                    Выбор темы
                  </div>
                </div>
                <button onClick={() => setOpen(false)} className="rounded-full p-2 hover:bg-white/10" style={{ color: 'var(--text-muted)' }} aria-label="Закрыть">
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto p-5">
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  Интерфейс и анимированный digital-rain фон мгновенно перекрасятся. Выбор сохраняется автоматически.
                </p>
                {THEME_ORDER.map((id) => {
                  const t = THEMES[id]
                  const active = id === themeId
                  return (
                    <motion.button
                      key={id}
                      onClick={() => setTheme(id)}
                      whileTap={{ scale: 0.98 }}
                      className="flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition"
                      style={{
                        borderColor: active ? t.accent : 'var(--border)',
                        background: active ? `${t.accent}14` : 'var(--surface)',
                      }}
                    >
                      <div className="flex gap-1">
                        {t.swatch.map((c) => (
                          <span key={c} className="h-8 w-3 rounded-full" style={{ background: c }} />
                        ))}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-semibold" style={{ color: 'var(--text)' }}>
                          {t.name}
                        </div>
                        <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                          {t.tagline}
                        </div>
                      </div>
                      {active && (
                        <span className="flex h-7 w-7 items-center justify-center rounded-full" style={{ background: t.gradient, color: t.bg }}>
                          <Check size={14} />
                        </span>
                      )}
                    </motion.button>
                  )
                })}
              </div>

              <div className="border-t px-5 py-4 text-xs" style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}>
                Совет: нажмите <kbd className="rounded border px-1.5 py-0.5" style={{ borderColor: 'var(--border)' }}>Esc</kbd>, чтобы закрыть
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
