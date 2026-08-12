import { api } from './apiBase'

async function sha1Hex(text: string): Promise<string> {
  const data = new TextEncoder().encode(text)
  const buf = await crypto.subtle.digest('SHA-1', data)
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase()
}

export interface LeakResult {
  pwned: boolean
  count: number
  error?: string
}

export async function checkPasswordLeak(password: string): Promise<LeakResult> {
  if (!password) return { pwned: false, count: 0, error: 'Пустой пароль' }
  try {
    const hash = await sha1Hex(password)
    const prefix = hash.slice(0, 5)
    const suffix = hash.slice(5)
    const res = await fetch(api(`/api/pwned/${prefix}`))
    if (!res.ok) throw new Error('upstream')
    const body = await res.text()
    for (const line of body.split('\n')) {
      const [suf, cnt] = line.trim().split(':')
      if (suf === suffix) return { pwned: true, count: Number(cnt) || 0 }
    }
    return { pwned: false, count: 0 }
  } catch {
    return { pwned: false, count: 0, error: 'Ошибка проверки' }
  }
}
