import { useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import {
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  Download,
  EyeOff,
  Fingerprint,
  Gauge,
  Globe,
  HelpCircle,
  KeyRound,
  Lock,
  RefreshCw,
  Search,
  Server,
  Shield,
  SlidersHorizontal,
  Zap,
} from 'lucide-react'
import Generator from './components/Generator'
import LeakChecker from './components/LeakChecker'
import ApkDownload from './components/ApkDownload'
import Reveal from './components/Reveal'
import SpotlightCard from './components/SpotlightCard'
import TiltCard from './components/TiltCard'
import MagneticButton from './components/MagneticButton'
import AnimatedBackground from './components/AnimatedBackground'
import CounterStat from './components/CounterStat'
import ThemeMenu from './components/ThemeMenu'
import Onboarding from './components/Onboarding'
import BottomBlur from './components/BottomBlur'
import Parallax from './components/Parallax'
import { useTheme } from './ThemeContext'
import { useIsMobile } from './lib/useIsMobile'
import { api } from './lib/apiBase'
import { STATIC_FAQS, STATIC_STATS, type Faq, type Stats } from './lib/staticData'

const APP_URL = '#generator'

const hints = [
  {
    icon: <SlidersHorizontal size={20} />,
    title: 'Настройте параметры',
    text: 'Двигайте слайдер длины и включайте наборы символов: A-Z, a-z, 0-9, !@#. Пароль обновится сам.',
  },
  {
    icon: <RefreshCw size={20} />,
    title: 'Сгенерируйте пароль',
    text: 'Кнопка обновления создаёт новый криптостойкий пароль. Шкала покажет его реальную надёжность.',
  },
  {
    icon: <Copy size={20} />,
    title: 'Скопируйте результат',
    text: 'Один клик по иконке копирования — и пароль в буфере обмена, готов к вставке.',
  },
]

const benefits = [
  {
    icon: <Lock size={20} />,
    title: 'Никаких серверов',
    desc: 'Пароли генерируются в браузере через Web Crypto API. Они физически не могут утечь, потому что никуда не отправляются.',
  },
  {
    icon: <Zap size={20} />,
    title: 'Мгновенно',
    desc: 'Криптостойкий пароль готов за миллисекунды. Слайдер длины и переключатели символов реагируют без задержки.',
  },
  {
    icon: <Gauge size={20} />,
    title: 'Честная оценка',
    desc: 'Сложность считается по энтропии в битах и времени взлома — без маркетинговых «зелёных галочек».',
  },
  {
    icon: <Search size={20} />,
    title: 'Проверка утечек',
    desc: 'Сверка с базами скомпрометированных паролей по модели k-anonymity — сам пароль не покидает устройство.',
  },
  {
    icon: <Fingerprint size={20} />,
    title: 'Настоящая случайность',
    desc: 'Источник энтропии — crypto.getRandomValues, а не предсказуемый Math.random. Каждый символ непредсказуем.',
  },
  {
    icon: <Shield size={20} />,
    title: 'Open-source',
    desc: 'Движок открыт и проверяем. Вам не нужно верить на слово — можно прочитать код самостоятельно.',
  },
]

const features = [
  {
    icon: <KeyRound size={20} />,
    title: 'Генератор',
    desc: 'Гибкая настройка длины и наборов символов для любого сервиса.',
    points: ['Длина от 6 до 40 символов', 'A-Z, a-z, 0-9 и спецсимволы', 'Web Crypto, гарантированная стойкость'],
  },
  {
    icon: <Gauge size={20} />,
    title: 'Оценка сложности',
    desc: 'Видите реальную силу пароля до того, как используете его.',
    points: ['Энтропия в битах в реальном времени', 'Оценка времени взлома', 'Понятная цветовая шкала'],
  },
  {
    icon: <Search size={20} />,
    title: 'Проверка утечек',
    desc: 'Узнайте, не засветился ли пароль в известных утечках.',
    points: ['Модель k-anonymity', 'Пароль не покидает браузер', 'Мгновенный результат'],
  },
]

export default function App() {
  const { theme } = useTheme()
  const isMobile = useIsMobile()
  const float = isMobile ? '' : 'card-float'
  const [stats, setStats] = useState<Stats>(STATIC_STATS)
  const [faqs, setFaqs] = useState<Faq[]>(STATIC_FAQS)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [showOnboarding, setShowOnboarding] = useState(false)

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })

  useEffect(() => {
    const seen = localStorage.getItem('passgen-onboarded')
    if (!seen) setShowOnboarding(true)
  }, [])

  const finishOnboarding = () => {
    localStorage.setItem('passgen-onboarded', '1')
    setShowOnboarding(false)
  }

  useEffect(() => {
    const loadStats = () =>
      fetch(api('/api/stats'))
        .then((r) => r.json())
        .then((d) => {
          if (d && typeof d.total_generated === 'number') setStats(d)
        })
        .catch(() => {})
    fetch(api('/api/faqs'))
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d) && d.length > 0) setFaqs(d)
      })
      .catch(() => {})
    loadStats()
    const t = setInterval(loadStats, 8000)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="relative min-h-screen overflow-x-hidden antialiased" style={{ background: 'transparent', color: 'var(--text)' }}>
      <div className="fixed inset-0 -z-20" style={{ background: 'var(--bg)', transition: 'background 0.5s ease' }} />
      <AnimatedBackground />
      <Backdrop />
      <BottomBlur />

      <motion.div
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left"
        style={{ scaleX: progress, background: theme.gradient }}
      />

      <Nav onHelp={() => setShowOnboarding(true)} />
      <ThemeMenu />

      <AnimatePresence>{showOnboarding && <Onboarding onDone={finishOnboarding} />}</AnimatePresence>

      <header className="relative mx-auto max-w-6xl px-5 pt-24 pb-14 sm:px-6 sm:pt-36 sm:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium backdrop-blur-[2px]"
              style={{ borderColor: 'var(--border)', background: 'var(--surface)', color: 'var(--text-muted)' }}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ background: theme.accent }} />
                <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: theme.accent }} />
              </span>
              Kali Linux Edition · Zero-knowledge
            </motion.div>

            <h1 className="mt-6 text-[2.5rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              <AnimatedWords text="Пароли, которым" delay={0.1} />
              <br />
              <motion.span
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="animate-gradient-text bg-clip-text text-transparent"
                style={{ backgroundImage: theme.gradient }}
              >
                невозможно
              </motion.span>{' '}
              <AnimatedWords text="не доверять" delay={0.55} inline />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed sm:text-lg"
              style={{ color: 'var(--text-muted)' }}
            >
              <span style={{ color: 'var(--text)' }}>PassGen</span> создаёт криптостойкие пароли прямо в вашем браузере,
              мгновенно оценивает их сложность и проверяет на утечки — ничего не покидает ваше устройство.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.82, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex w-full flex-col gap-3 sm:mt-9 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            >
              {isMobile ? (
                <a
                  href={APP_URL}
                  className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3.5 font-semibold sm:w-auto"
                  style={{ background: theme.gradient, color: theme.bg, boxShadow: `0 8px 40px -8px ${theme.accent}aa` }}
                >
                  <span className="relative">Открыть генератор</span>
                  <ArrowRight size={18} className="relative" />
                </a>
              ) : (
                <MagneticButton
                  href={APP_URL}
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-6 py-3.5 font-semibold"
                  style={{ background: theme.gradient, color: theme.bg, boxShadow: `0 8px 40px -8px ${theme.accent}aa` }}
                >
                  <span className="shimmer-line absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="relative">Открыть генератор</span>
                  <ArrowRight size={18} className="relative transition group-hover:translate-x-1" />
                </MagneticButton>
              )}
              <motion.button
                onClick={() => setShowOnboarding(true)}
                whileTap={{ scale: 0.97 }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border px-6 py-3.5 font-medium backdrop-blur-[2px] transition sm:w-auto"
                style={{ borderColor: 'var(--border)', color: 'var(--text)' }}
              >
                <HelpCircle size={18} /> Как пользоваться
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="mt-10 grid grid-cols-3 gap-3 sm:mt-12 sm:flex sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-5"
            >
              <CounterStat value={stats.total_generated} label="паролей создано" />
              <div className="hidden h-10 w-px sm:block" style={{ background: 'var(--border)' }} />
              <CounterStat value={256} suffix="-бит" label="макс. энтропия" />
              <div className="hidden h-10 w-px sm:block" style={{ background: 'var(--border)' }} />
              <CounterStat value={5} label="наборов символов" />
            </motion.div>
          </div>

          <motion.div
            id="generator"
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="scroll-mt-24"
          >
            {isMobile ? (
              <Generator />
            ) : (
              <Parallax speed={28}>
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
                  <Generator />
                </motion.div>
              </Parallax>
            )}
          </motion.div>
        </div>
      </header>

      <section className="relative mx-auto max-w-6xl px-5 pb-8 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-3">
          {hints.map((hint, i) => (
            <Reveal key={hint.title} delayFactor={i}>
              <SpotlightCard
                className={`card-3d ${float} h-full rounded-2xl border`}
                style={{ borderColor: 'var(--border)', background: 'var(--surface)', animationDelay: `${i * 0.6}s` }}
                spotColor={`${theme.accent}1f`}
                radius={300}
              >
                <div className="flex items-start gap-4 p-5">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                    style={{ background: theme.gradient, color: theme.bg }}
                  >
                    {hint.icon}
                  </span>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wide" style={{ color: theme.accent }}>
                      Шаг {i + 1}
                    </div>
                    <div className="mt-0.5 font-semibold" style={{ color: 'var(--text)' }}>
                      {hint.title}
                    </div>
                    <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      {hint.text}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="checker" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-14 sm:px-6 sm:py-20">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <Reveal variant="left">
            <div>
              <span className="text-sm font-medium uppercase tracking-[0.2em]" style={{ color: theme.accent }}>
                Проверка утечек
              </span>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: 'var(--text)' }}>
                Ваш пароль уже украли?
              </h2>
              <p className="mt-4 max-w-md" style={{ color: 'var(--text-muted)' }}>
                Вставьте любой свой пароль и узнайте, не засветился ли он в известных утечках данных. Проверка идёт по
                модели <span style={{ color: 'var(--text)' }}>k-anonymity</span> — сам пароль остаётся только у вас, на
                сервер уходит лишь короткий фрагмент хэша.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  'Сравнение с миллиардами скомпрометированных паролей',
                  'Живая оценка сложности во время ввода',
                  'Полная приватность: пароль не покидает браузер',
                ].map((t) => (
                  <Reveal key={t} variant="left">
                    <li className="flex items-start gap-2.5 text-sm" style={{ color: 'var(--text)' }}>
                      <Check size={16} className="mt-0.5 shrink-0" style={{ color: theme.accent }} />
                      {t}
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal variant="right">
            <LeakChecker />
          </Reveal>
        </div>
      </section>

      <ApkDownload />

      <Reveal variant="fade">
        <section className="border-y backdrop-blur-[2px]" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
          <div
            className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-5 gap-y-3 px-5 py-5 text-xs sm:gap-x-10 sm:gap-y-4 sm:px-6 sm:py-6 sm:text-sm"
            style={{ color: 'var(--text-muted)' }}
          >
            {[
              { icon: <Lock size={15} />, t: 'AES-уровень энтропии' },
              { icon: <EyeOff size={15} />, t: 'Без логов и трекинга' },
              { icon: <Server size={15} />, t: 'Open-source движок' },
              { icon: <Globe size={15} />, t: 'Работает офлайн' },
              { icon: <Fingerprint size={15} />, t: 'crypto.getRandomValues' },
            ].map((x, i) => (
              <span key={i} className="inline-flex items-center gap-2 transition hover:opacity-100" style={{ opacity: 0.9 }}>
                <span style={{ color: theme.accent }}>{x.icon}</span> {x.t}
              </span>
            ))}
          </div>
        </section>
      </Reveal>

      <section id="benefits" className="relative mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-24">
        <Reveal variant="scale">
          <SectionHead
            kicker="Почему PassGen"
            title="Безопасность, которая не требует доверия"
            sub="Архитектура zero-knowledge: вся работа происходит локально, а вы видите доказательства, а не обещания."
          />
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delayFactor={i} variant="scale">
              <div className={`${float} h-full`} style={{ animationDelay: `${(i % 3) * 0.8}s` }}>
                <TiltCard className="h-full" max={9}>
                  <SpotlightCard
                    className="h-full rounded-3xl border transition-shadow hover:shadow-2xl"
                    style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
                    spotColor={`${theme.accent}1f`}
                  >
                    <div className="p-6" style={{ transform: 'translateZ(30px)' }}>
                      <IconBadge>{b.icon}</IconBadge>
                      <h3 className="mt-5 text-lg font-semibold" style={{ color: 'var(--text)' }}>
                        {b.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                        {b.desc}
                      </p>
                    </div>
                  </SpotlightCard>
                </TiltCard>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="features" className="relative mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-24">
        <Reveal variant="scale">
          <SectionHead
            kicker="Возможности"
            title="Три инструмента в одном экране"
            sub="Генерация, оценка сложности и проверка утечек работают вместе, без переключения контекста."
          />
        </Reveal>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delayFactor={i} variant="scale">
              <div className={`${float} h-full`} style={{ animationDelay: `${i * 0.9}s` }}>
                <TiltCard className="h-full" max={8}>
                  <SpotlightCard
                    className="h-full rounded-3xl border transition-shadow hover:shadow-2xl"
                    style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
                    spotColor={`${theme.accent}26`}
                  >
                    <div className="p-7" style={{ transform: 'translateZ(28px)' }}>
                      <IconBadge>{f.icon}</IconBadge>
                      <h3 className="mt-5 text-xl font-semibold" style={{ color: 'var(--text)' }}>
                        {f.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                        {f.desc}
                      </p>
                      <ul className="mt-5 space-y-2.5">
                        {f.points.map((p) => (
                          <li key={p} className="flex items-start gap-2.5 text-sm" style={{ color: 'var(--text)' }}>
                            <Check size={16} className="mt-0.5 shrink-0" style={{ color: theme.accent }} />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </SpotlightCard>
                </TiltCard>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-24">
        <Reveal variant="scale">
          <SectionHead
            kicker="Интерфейс"
            title="Спокойный, точный, без лишнего"
            sub="Каждый элемент на своём месте: генерация, оценка сложности и проверка утечек — на одном экране."
          />
        </Reveal>
        <Reveal variant="scale">
          <SpotlightCard
            className="mt-14 rounded-[28px] border shadow-2xl"
            style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
            spotColor={`${theme.accent2}24`}
            radius={500}
          >
            <div className="p-3">
              <div className="flex items-center gap-1.5 px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                <span className="ml-3 rounded-md px-3 py-1 text-xs" style={{ background: 'var(--surface)', color: 'var(--text-muted)' }}>
                  passgen.app
                </span>
              </div>
              <div className="grid gap-6 rounded-2xl p-6 sm:p-10 lg:grid-cols-2 lg:items-center" style={{ background: 'var(--bg)' }}>
                <div className="space-y-5">
                  <PreviewRow icon={<KeyRound size={16} />} title="Сгенерированный пароль" mono="7xQ#vR2!kLm$9pZ&Wn4t" tint={theme.accent} index={0} />
                  <PreviewRow icon={<Gauge size={16} />} title="Оценка сложности" mono="Максимальный · 131 бит" tint={theme.accent3} index={1} />
                  <PreviewRow icon={<Search size={16} />} title="Проверка утечек" mono="0 совпадений · k-anonymity" tint={theme.accent2} index={2} />
                </div>
                <div className="hidden lg:block">
                  <Generator />
                </div>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </section>

      <section id="faq" className="relative mx-auto max-w-3xl px-5 py-16 sm:px-6 sm:py-24">
        <Reveal variant="scale">
          <SectionHead kicker="FAQ" title="Частые вопросы" sub="Коротко о приватности, технологиях и о том, как всё устроено." />
        </Reveal>
        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={f.id} delayFactor={i}>
              <SpotlightCard
                className="card-3d rounded-2xl border"
                style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
                spotColor={`${theme.accent}17`}
                radius={300}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === f.id ? null : f.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-medium" style={{ color: 'var(--text)' }}>
                    {f.question}
                  </span>
                  <motion.span animate={{ rotate: openFaq === f.id ? 180 : 0 }} transition={{ duration: 0.3 }} className="shrink-0" style={{ color: 'var(--text-muted)' }}>
                    <ChevronDown size={18} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {openFaq === f.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="px-5 pb-5 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                        {f.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-5 pb-20 sm:px-6 sm:pb-28">
        <Reveal variant="scale">
          <SpotlightCard
            className="card-3d rounded-[32px] border"
            style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
            spotColor="rgba(255,255,255,0.12)"
            radius={600}
          >
            <div className="relative p-7 text-center sm:p-16">
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                animate={{ opacity: [0.4, 0.7, 0.4] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                style={{ background: `radial-gradient(600px 300px at 50% 0%, ${theme.accent}2e, transparent 70%)` }}
              />
              <div className="relative">
                <div
                  className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl"
                  style={{ background: theme.gradient, color: theme.bg }}
                >
                  <KeyRound size={26} />
                </div>
                <h2 className="mx-auto max-w-2xl text-2xl font-semibold leading-tight tracking-tight sm:text-5xl" style={{ color: 'var(--text)' }}>
                  Создайте первый надёжный пароль прямо сейчас
                </h2>
                <p className="mx-auto mt-5 max-w-lg" style={{ color: 'var(--text-muted)' }}>
                  Бесплатно, без регистрации и без передачи данных. Один клик — и вы под защитой.
                </p>
                <motion.a
                  href={APP_URL}
                  whileTap={{ scale: 0.97 }}
                  className="group mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 font-semibold shadow-2xl sm:w-auto"
                  style={{ background: theme.gradient, color: theme.bg }}
                >
                  <KeyRound size={18} />
                  Перейти в приложение
                  <ArrowRight size={18} className="transition group-hover:translate-x-1" />
                </motion.a>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </section>

      <Footer />
    </div>
  )
}

function AnimatedWords({ text, delay = 0, inline = false }: { text: string; delay?: number; inline?: boolean }) {
  const words = text.split(' ')
  return (
    <span className={inline ? '' : 'block'}>
      {words.map((w, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 28, filter: 'blur(1px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.7, delay: delay + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {w}
          {i < words.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </span>
  )
}

function Nav({ onHelp }: { onHelp: () => void }) {
  const { theme } = useTheme()
  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 border-b backdrop-blur-[3px]"
      style={{ borderColor: 'var(--border)', background: `color-mix(in srgb, var(--bg) 72%, transparent)` }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-6">
        <a href="#" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: theme.gradient, color: theme.bg }}>
            <Shield size={18} />
          </span>
          <span className="text-lg font-semibold tracking-tight" style={{ color: 'var(--text)' }}>
            PassGen
          </span>
        </a>
        <div className="hidden items-center gap-8 text-sm md:flex" style={{ color: 'var(--text-muted)' }}>
          {[
            ['Проверка', '#checker'],
            ['Приложение', '#apk'],
            ['Функции', '#features'],
            ['FAQ', '#faq'],
          ].map(([t, h]) => (
            <a key={h} href={h} className="transition hover:opacity-100" style={{ opacity: 0.8 }}>
              {t}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={onHelp} className="rounded-full p-2 transition hover:bg-white/10" style={{ color: 'var(--text-muted)' }} aria-label="Помощь">
            <HelpCircle size={18} />
          </button>
          <a href="#apk" className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium" style={{ background: theme.gradient, color: theme.bg }}>
            <Download size={15} /> APK
          </a>
        </div>
      </div>
    </motion.nav>
  )
}

function SectionHead({ kicker, title, sub }: { kicker: string; title: string; sub: string }) {
  const { theme } = useTheme()
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className="text-sm font-medium uppercase tracking-[0.2em]" style={{ color: theme.accent }}>
        {kicker}
      </span>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: 'var(--text)' }}>
        {title}
      </h2>
      <p className="mt-4" style={{ color: 'var(--text-muted)' }}>
        {sub}
      </p>
    </div>
  )
}

function IconBadge({ children }: { children: ReactNode }) {
  const { theme } = useTheme()
  return (
    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: theme.gradient, color: theme.bg }}>
      {children}
    </span>
  )
}

function PreviewRow({
  icon,
  title,
  mono,
  tint,
  index = 0,
}: {
  icon: ReactNode
  title: string
  mono: string
  tint: string
  index?: number
}) {
  return (
    <Reveal delayFactor={index} variant="left">
      <div className="flex items-center gap-4 rounded-2xl border p-4" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
        <span className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: `${tint}22`, color: tint }}>
          {icon}
        </span>
        <div className="min-w-0">
          <div className="text-sm" style={{ color: 'var(--text-muted)' }}>
            {title}
          </div>
          <div className="truncate font-mono text-sm font-medium" style={{ color: 'var(--text)' }}>
            {mono}
          </div>
        </div>
      </div>
    </Reveal>
  )
}

function Backdrop() {
  const { theme } = useTheme()
  const isMobile = useIsMobile()
  if (isMobile) {
    return (
      <div className="pointer-events-none fixed inset-0 -z-[5] overflow-hidden" style={{ mixBlendMode: 'screen' }}>
        <div className="absolute -left-[20%] -top-[15%] h-[42vmin] w-[42vmin] rounded-full opacity-30 blur-[70px]" style={{ background: theme.accent }} />
        <div className="absolute -right-[18%] -top-[10%] h-[38vmin] w-[38vmin] rounded-full opacity-25 blur-[70px]" style={{ background: theme.accent2 }} />
        <div className="absolute -bottom-[18%] -left-[12%] h-[40vmin] w-[40vmin] rounded-full opacity-20 blur-[70px]" style={{ background: theme.accent3 }} />
        <div className="absolute -bottom-[15%] -right-[15%] h-[36vmin] w-[36vmin] rounded-full opacity-22 blur-[70px]" style={{ background: theme.accent }} />
      </div>
    )
  }
  return (
    <div className="pointer-events-none fixed inset-0 -z-[5] overflow-hidden" style={{ mixBlendMode: 'screen' }}>
      <motion.div
        className="absolute -left-[20%] -top-[18%] h-[48vmin] w-[48vmin] rounded-full opacity-35 blur-[120px]"
        style={{ background: theme.accent }}
        animate={{ opacity: [0.25, 0.4, 0.25], scale: [1, 1.08, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -right-[18%] -top-[12%] h-[44vmin] w-[44vmin] rounded-full opacity-30 blur-[120px]"
        style={{ background: theme.accent2 }}
        animate={{ opacity: [0.2, 0.38, 0.2], scale: [1.05, 1, 1.05] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-[20%] -left-[14%] h-[46vmin] w-[46vmin] rounded-full opacity-25 blur-[120px]"
        style={{ background: theme.accent3 }}
        animate={{ opacity: [0.18, 0.32, 0.18] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-[16%] -right-[16%] h-[42vmin] w-[42vmin] rounded-full opacity-28 blur-[120px]"
        style={{ background: theme.accent }}
        animate={{ opacity: [0.22, 0.35, 0.22], scale: [1, 1.06, 1] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}

function Footer() {
  const { theme } = useTheme()
  return (
    <footer className="border-t px-5 py-8 sm:px-6" style={{ borderColor: 'var(--border)' }}>
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-md" style={{ background: theme.gradient, color: theme.bg }}>
            <Shield size={14} />
          </span>
          <span className="text-sm font-medium" style={{ color: 'var(--text)' }}>
            PassGen
          </span>
          <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
            © 2026 · Приватность по умолчанию
          </span>
        </div>
        <div className="flex items-center gap-5 text-sm" style={{ color: 'var(--text-muted)' }}>
          <a href="#apk" className="inline-flex items-center gap-1.5 transition hover:opacity-100" style={{ opacity: 0.85 }}>
            <Download size={14} /> Скачать APK
          </a>
          <a href="#features" className="transition hover:opacity-100" style={{ opacity: 0.85 }}>
            Функции
          </a>
          <a href="https://github.com" className="inline-flex items-center gap-1.5 transition hover:opacity-100" style={{ opacity: 0.85 }}>
            GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
