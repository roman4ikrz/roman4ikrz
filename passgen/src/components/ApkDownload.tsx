import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Check,
  ChevronDown,
  Download,
  HardDrive,
  Package,
  Shield,
  Smartphone,
  Users,
} from 'lucide-react'
import Reveal from './Reveal'
import SpotlightCard from './SpotlightCard'
import { useTheme } from '../ThemeContext'
import { api } from '../lib/apiBase'

interface ApkInfo {
  version: string
  file_size: string
  min_android: string
  downloads: number
  available: boolean
  file_url: string
}

const INSTALL = [
  { t: 'Скачайте .apk', d: 'Нажмите кнопку загрузки выше — файл сохранится в папку «Загрузки».' },
  { t: 'Разрешите установку', d: 'При первом запуске Android попросит разрешить установку из этого источника — нажмите «Разрешить».' },
  { t: 'Откройте файл', d: 'Тапните по скачанному passgen.apk в шторке уведомлений или в файловом менеджере.' },
  { t: 'Установите и запустите', d: 'Нажмите «Установить», дождитесь завершения и откройте PassGen с рабочего стола.' },
]

export default function ApkDownload() {
  const { theme } = useTheme()
  const [info, setInfo] = useState<ApkInfo | null>(null)
  const [safeOpen, setSafeOpen] = useState(false)
  const [downloading, setDownloading] = useState(false)

  useEffect(() => {
    fetch(api('/api/apk'))
      .then((r) => r.json())
      .then((d) => d && setInfo(d))
      .catch(() => {
        setInfo({
          version: '1.0.0',
          file_size: '10.4 МБ',
          min_android: 'Android 7.0+',
          downloads: 7,
          available: true,
          file_url:
            'https://xjkrpijxcmcsietrctwl.supabase.co/storage/v1/object/public/releases/passgen.apk',
        })
      })
  }, [])

  const stats = [
    { icon: <Package size={16} />, label: 'Версия', value: info?.version ?? '—' },
    { icon: <HardDrive size={16} />, label: 'Размер', value: info?.file_size ?? '—' },
    { icon: <Smartphone size={16} />, label: 'Android', value: info?.min_android ?? '—' },
    {
      icon: <Users size={16} />,
      label: 'Скачали',
      value: info ? info.downloads.toLocaleString('ru-RU') : '—',
    },
  ]

  const download = () => {
    if (!info?.available || !info.file_url) return
    setDownloading(true)
    const a = document.createElement('a')
    a.href = info.file_url
    a.download = 'passgen.apk'
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => setDownloading(false), 1500)
  }

  return (
    <section id="apk" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-6 sm:py-24">
      <Reveal>
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-medium uppercase tracking-[0.2em]" style={{ color: theme.accent }}>
            Android-приложение
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: 'var(--text)' }}>
            PassGen в кармане
          </h2>
          <p className="mt-4" style={{ color: 'var(--text-muted)' }}>
            Нативное приложение для Android в стиле Kali Linux. Генерация и проверка паролей работают полностью офлайн —
            установите .apk напрямую, без магазинов.
          </p>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        <Reveal>
          <SpotlightCard
            className="card-3d h-full rounded-3xl border"
            style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
            spotColor={`${theme.accent}22`}
          >
            <div className="p-5 sm:p-7">
              <div className="mb-5 flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-2 font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  ~/passgen $ install passgen.apk
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-2xl"
                  style={{ background: theme.gradient, color: theme.bg }}
                >
                  <Smartphone size={26} />
                </div>
                <div>
                  <div className="text-lg font-semibold" style={{ color: 'var(--text)' }}>
                    PassGen для Android
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-sm" style={{ color: '#34d399' }}>
                    <Check size={14} /> Проверено · без рекламы и трекинга
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-xl border px-3 py-3"
                    style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
                  >
                    <div className="mb-1 flex items-center gap-1.5 text-[10px] uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
                      <span style={{ color: theme.accent }}>{s.icon}</span>
                      {s.label}
                    </div>
                    <div className="font-semibold" style={{ color: 'var(--text)' }}>
                      {s.value}
                    </div>
                  </div>
                ))}
              </div>

              <motion.button
                onClick={download}
                whileTap={{ scale: 0.97 }}
                disabled={!info?.available}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 font-semibold disabled:opacity-50"
                style={{ background: theme.gradient, color: theme.bg }}
              >
                <Download size={18} />
                {downloading
                  ? 'Загрузка началась'
                  : info?.available
                    ? `Скачать APK · ${info.file_size}`
                    : 'Сборка скоро будет доступна'}
              </motion.button>
              <p className="mt-3 text-center text-[11px]" style={{ color: 'var(--text-muted)' }}>
                Прямая загрузка .apk · сборка для arm64 / armeabi-v7a
              </p>
            </div>
          </SpotlightCard>
        </Reveal>

        <Reveal delayFactor={1}>
          <SpotlightCard
            className="card-3d h-full rounded-3xl border"
            style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
            spotColor={`${theme.accent2}22`}
          >
            <div className="p-5 sm:p-7">
              <div className="mb-5 font-mono text-sm font-semibold" style={{ color: theme.accent }}>
                &gt; Как установить
              </div>
              <ol className="space-y-4">
                {INSTALL.map((step, i) => (
                  <li key={step.t} className="flex gap-3">
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-semibold"
                      style={{ background: theme.gradient, color: theme.bg }}
                    >
                      {i + 1}
                    </span>
                    <div>
                      <div className="font-medium" style={{ color: 'var(--text)' }}>
                        {step.t}
                      </div>
                      <p className="mt-0.5 text-sm" style={{ color: 'var(--text-muted)' }}>
                        {step.d}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <button
                onClick={() => setSafeOpen((v) => !v)}
                className="mt-6 flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left"
                style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
              >
                <span className="inline-flex items-center gap-2 font-medium" style={{ color: 'var(--text)' }}>
                  <Shield size={16} style={{ color: theme.accent }} /> Это безопасно?
                </span>
                <motion.span animate={{ rotate: safeOpen ? 180 : 0 }} style={{ color: 'var(--text-muted)' }}>
                  <ChevronDown size={18} />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {safeOpen && (
                  <motion.p
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden px-1 pt-3 text-sm leading-relaxed"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Установка .apk напрямую — стандартный способ для Android. PassGen генерирует пароли локально на
                    устройстве и не требует доступа к интернету для работы генератора. Приложение не собирает данные, не
                    показывает рекламу и полностью бесплатно.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  )
}
