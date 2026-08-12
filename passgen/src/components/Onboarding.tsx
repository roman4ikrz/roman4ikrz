import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Copy, RefreshCw, Shield, SlidersHorizontal, X } from 'lucide-react'
import { useTheme } from '../ThemeContext'

const STEPS = [
  {
    icon: <Shield size={28} />,
    title: 'Добро пожаловать в PassGen',
    text: 'Футуристичный генератор паролей. Всё работает локально в вашем браузере — ни один символ не покидает устройство и не отправляется на сервер.',
  },
  {
    icon: <SlidersHorizontal size={28} />,
    title: 'Настройте параметры',
    text: 'Двигайте слайдер длины (6–40 символов) и включайте нужные наборы: заглавные A-Z, строчные a-z, цифры 0-9 и спецсимволы !@#. Пароль пересоздаётся автоматически.',
  },
  {
    icon: <RefreshCw size={28} />,
    title: 'Создавайте пароли',
    text: 'Нажмите иконку обновления, чтобы сгенерировать новый пароль. Каждый раз источником случайности служит криптостойкий crypto.getRandomValues.',
  },
  {
    icon: <Copy size={28} />,
    title: 'Копируйте в один клик',
    text: 'Кнопка копирования переносит пароль в буфер обмена — появится подтверждение. Вставьте его в форму регистрации или менеджер паролей.',
  },
  {
    icon: <Shield size={28} />,
    title: 'Следите за надёжностью',
    text: 'Шкала показывает реальную сложность в битах энтропии, ориентировочное время взлома и результат проверки на утечки. Готово — вы под защитой!',
  },
]

export default function Onboarding({ onDone }: { onDone: () => void }) {
  const { theme } = useTheme()
  const [step, setStep] = useState(0)
  const last = step === STEPS.length - 1

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onDone()
      if (e.key === 'ArrowRight') setStep((s) => Math.min(STEPS.length - 1, s + 1))
      if (e.key === 'ArrowLeft') setStep((s) => Math.max(0, s - 1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onDone])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-5"
      style={{ background: 'color-mix(in srgb, var(--bg) 72%, transparent)', backdropFilter: 'blur(2px)' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        className="relative w-full max-w-lg overflow-hidden rounded-3xl border shadow-2xl"
        style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
      >
        <button
          onClick={onDone}
          className="absolute right-3 top-3 z-10 rounded-full p-2 hover:bg-white/10"
          style={{ color: 'var(--text-muted)' }}
          aria-label="Закрыть"
        >
          <X size={18} />
        </button>

        <div className="p-6 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3 }}
            >
              <div
                className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl"
                style={{ background: theme.gradient, color: theme.bg }}
              >
                {STEPS[step].icon}
              </div>
              <h3 className="text-2xl font-semibold tracking-tight" style={{ color: 'var(--text)' }}>
                {STEPS[step].title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {STEPS[step].text}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-between gap-3">
            <div className="flex gap-1.5">
              {STEPS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setStep(i)}
                  className="h-1.5 rounded-full transition-all"
                  style={{
                    width: i === step ? 22 : 8,
                    background: i === step ? theme.accent : 'var(--border)',
                  }}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button onClick={onDone} className="rounded-full px-3 py-2 text-sm" style={{ color: 'var(--text-muted)' }}>
                Пропустить
              </button>
              {step > 0 && (
                <button onClick={() => setStep((s) => s - 1)} className="rounded-full border px-4 py-2 text-sm" style={{ borderColor: 'var(--border)', color: 'var(--text)' }}>
                  Назад
                </button>
              )}
              <button
                onClick={() => (last ? onDone() : setStep((s) => s + 1))}
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold"
                style={{ background: theme.gradient, color: theme.bg }}
              >
                {last ? 'Начать' : 'Далее'}
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
