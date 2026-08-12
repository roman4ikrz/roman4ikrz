import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { createHash } from 'node:crypto'

const STATIC_FAQS = [
  {
    id: 1,
    question: 'Пароли действительно не отправляются на сервер?',
    answer:
      'Да. Генерация и оценка сложности выполняются полностью в вашем браузере через Web Crypto API. Ни один символ пароля не покидает устройство — это легко проверить во вкладке «Сеть» браузера.',
    sort_order: 1,
  },
  {
    id: 2,
    question: 'Насколько случайны генерируемые пароли?',
    answer:
      'PassGen использует crypto.getRandomValues — криптографически стойкий генератор случайных чисел, встроенный в браузер. В отличие от Math.random, его результат непредсказуем и подходит для безопасности.',
    sort_order: 2,
  },
  {
    id: 3,
    question: 'Как работает проверка на утечки без передачи пароля?',
    answer:
      'Используется модель k-anonymity: на сервер отправляется только короткий префикс хэша SHA-1, а сравнение происходит локально. Сам пароль и его полный хэш никогда не покидают браузер.',
    sort_order: 3,
  },
  {
    id: 4,
    question: 'Что означает оценка сложности в битах?',
    answer:
      'Энтропия в битах показывает, насколько трудно подобрать пароль перебором. Каждый дополнительный бит удваивает число вариантов. Пароль выше 80 бит считается надёжным, выше 100 — практически невзламываемым.',
    sort_order: 4,
  },
  {
    id: 5,
    question: 'Нужна ли регистрация или оплата?',
    answer:
      'Нет. PassGen полностью бесплатен, не требует аккаунта и не собирает персональные данные. Откройте приложение и сразу создавайте пароли.',
    sort_order: 5,
  },
  {
    id: 6,
    question: 'Можно ли доверять открытому коду?',
    answer:
      'Именно поэтому движок PassGen открыт. Вы или независимые специалисты можете прочитать исходный код и убедиться, что приложение делает ровно то, что заявлено — без скрытой телеметрии.',
    sort_order: 6,
  },
]

const stats = { id: 1, total_generated: 185646, strong_generated: 163235 }

function apiPlugin(): Plugin {
  return {
    name: 'passgen-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split('?')[0] ?? ''
        const send = (code: number, data: unknown) => {
          res.statusCode = code
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(data))
        }

        if (url === '/api/faqs' && req.method === 'GET') {
          return send(200, STATIC_FAQS)
        }
        if (url === '/api/stats') {
          if (req.method === 'GET') return send(200, stats)
          if (req.method === 'POST') {
            let body = ''
            req.on('data', (c) => (body += c))
            req.on('end', () => {
              try {
                const j = JSON.parse(body || '{}')
                stats.total_generated += 1
                if (j?.strong) stats.strong_generated += 1
              } catch {
                stats.total_generated += 1
              }
              send(200, stats)
            })
            return
          }
        }
        if (url === '/api/apk' && req.method === 'GET') {
          return send(200, {
            id: 1,
            version: '1.0.0',
            file_size: '10.4 МБ',
            min_android: 'Android 7.0+',
            downloads: 7,
            available: true,
            file_url:
              'https://xjkrpijxcmcsietrctwl.supabase.co/storage/v1/object/public/releases/passgen.apk',
            updated_at: '2026',
          })
        }
        if (url.startsWith('/api/pwned/') && req.method === 'GET') {
          const prefix = url.replace('/api/pwned/', '').toUpperCase()
          if (!/^[A-F0-9]{5}$/.test(prefix)) return send(400, { error: 'bad prefix' })
          try {
            const r = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`, {
              headers: { 'Add-Padding': 'true', 'User-Agent': 'PassGen' },
            })
            const text = await r.text()
            res.statusCode = 200
            res.setHeader('Content-Type', 'text/plain')
            res.end(text)
          } catch {
            send(502, { error: 'upstream' })
          }
          return
        }
        // unused hash helper keeps crypto import meaningful for future
        void createHash
        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), apiPlugin()],
})
