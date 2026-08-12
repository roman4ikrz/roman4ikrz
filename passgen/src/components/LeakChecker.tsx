import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Eye, EyeOff, Lock, Search, ShieldAlert, ShieldCheck, Loader2 } from 'lucide-react'
import SpotlightCard from './SpotlightCard'
import { useTheme } from '../ThemeContext'
import { assessStrength, type GenOpts } from '../lib/password'
import { checkPasswordLeak } from '../lib/leakCheck'

export default function LeakChecker() {
  const { theme } = useTheme()
  const [value, setValue] = useState('')
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<null | { pwned: boolean; count: number; error?: string }>(null)

  const opts: GenOpts = useMemo(() => {
    const hasUpper = /[A-Z]/.test(value)
    const hasLower = /[a-z]/.test(value)
    const hasDigits = /\d/.test(value)
    const hasSymbols = /[^A-Za-z0-9]/.test(value)
    return {
      length: Math.max(value.length, 1),
      upper: hasUpper,
      lower: hasLower || (!hasUpper && !hasDigits && !hasSymbols),
      digits: hasDigits,
      symbols: hasSymbols,
    }
  }, [value])

  const strength = useMemo(() => (value ? assessStrength(value, opts) : null), [value, opts])

  const onChange = (v: string) => {
    setValue(v)
    setResult(null)
  }

  const run = async () => {
    if (!value || loading) return
    setLoading(true)
    setResult(null)
    const r = await checkPasswordLeak(value)
    setResult(r)
    setLoading(false)
  }

  return (
    <SpotlightCard
      className="card-3d w-full max-w-full overflow-hidden rounded-3xl border shadow-2xl backdrop-blur-[2px]"
      style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
      spotColor={`${theme.accent}22`}
    >
      <div className="relative p-4 sm:p-7">
        <div className="flex items-center gap-3">
          <motion.span
            whileHover={{ rotate: 8, scale: 1.08 }}
            className="flex h-10 w-10 items-center justify-center rounded-xl"
            style={{ background: theme.gradient, color: theme.bg }}
          >
            <Search size={18} />
          </motion.span>
          <div>
            <h3 className="text-lg font-semibold" style={{ color: 'var(--text)' }}>
              Проверьте свой пароль
            </h3>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Введите пароль — проверим его на утечки
            </p>
          </div>
        </div>

        <div
          className="mt-5 flex items-center gap-2 rounded-2xl border px-4 py-3.5"
          style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
        >
          <Lock size={16} className="shrink-0" style={{ color: 'var(--text-muted)' }} />
          <input
            type={show ? 'text' : 'password'}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && run()}
            placeholder="Введите ваш пароль…"
            className="min-w-0 flex-1 bg-transparent font-mono text-base outline-none placeholder:opacity-40"
            style={{ color: 'var(--text)' }}
            autoComplete="off"
            spellCheck={false}
          />
          <button
            onClick={() => setShow((s) => !s)}
            className="shrink-0 rounded-lg p-1.5 transition hover:bg-white/10"
            style={{ color: 'var(--text-muted)' }}
            aria-label={show ? 'Скрыть' : 'Показать'}
          >
            {show ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        </div>

        {strength && (
          <div className="mt-3 flex items-center justify-between text-xs">
            <span style={{ color: strength.color }}>{strength.label}</span>
            <span style={{ color: 'var(--text-muted)' }}>
              {strength.entropy} бит · взлом ~ {strength.crack}
            </span>
          </div>
        )}

        <motion.button
          onClick={run}
          whileTap={{ scale: 0.97 }}
          disabled={!value || loading}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 font-semibold disabled:opacity-50"
          style={{ background: theme.gradient, color: theme.bg }}
        >
          {loading ? (
            <>
              <Loader2 size={18} className="animate-spin" /> Проверяем…
            </>
          ) : (
            <>
              <Search size={18} /> Проверить на утечки
            </>
          )}
        </motion.button>

        <AnimatePresence mode="wait">
          {result && !result.error && (
            <motion.div
              key={result.pwned ? 'bad' : 'good'}
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={
                result.pwned
                  ? { opacity: 1, y: 0, scale: 1, x: [0, -6, 6, -4, 4, 0] }
                  : { opacity: 1, y: 0, scale: 1 }
              }
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="mt-5 rounded-2xl border p-4"
              style={{
                borderColor: result.pwned ? '#f43f5e55' : '#34d39955',
                background: result.pwned ? '#f43f5e12' : '#34d39912',
              }}
            >
              <div className="flex items-start gap-3">
                {result.pwned ? (
                  <ShieldAlert size={22} className="shrink-0 text-[#f43f5e]" />
                ) : (
                  <ShieldCheck size={22} className="shrink-0 text-[#34d399]" />
                )}
                <div>
                  <div className="font-semibold" style={{ color: 'var(--text)' }}>
                    {result.pwned ? 'Пароль скомпрометирован' : 'Пароль не найден в утечках'}
                  </div>
                  <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
                    {result.pwned
                      ? `Этот пароль встречался в утечках ${result.count.toLocaleString('ru-RU')} раз. Замените его.`
                      : 'Этот пароль не встречается в известных базах скомпрометированных паролей. Хороший знак.'}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
          {result?.error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 text-sm" style={{ color: '#f43f5e' }}>
              Ошибка проверки
            </motion.div>
          )}
        </AnimatePresence>

        <p className="mt-4 text-center text-[11px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          Пароль не покидает браузер — на сервер уходит только 5 символов SHA-1-хэша (k-anonymity)
        </p>
      </div>
    </SpotlightCard>
  )
}
