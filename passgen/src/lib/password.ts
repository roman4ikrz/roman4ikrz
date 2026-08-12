const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const LOWER = 'abcdefghijklmnopqrstuvwxyz'
const DIGITS = '0123456789'
const SYMBOLS = '!@#$%^&*()-_=+[]{}|;:,.<>?/~'

export interface GenOpts {
  length: number
  upper: boolean
  lower: boolean
  digits: boolean
  symbols: boolean
}

export function generatePassword(opts: GenOpts): string {
  let pool = ''
  if (opts.upper) pool += UPPER
  if (opts.lower) pool += LOWER
  if (opts.digits) pool += DIGITS
  if (opts.symbols) pool += SYMBOLS
  if (!pool) pool = LOWER

  const bytes = new Uint32Array(opts.length)
  crypto.getRandomValues(bytes)
  let out = ''
  for (let i = 0; i < opts.length; i++) out += pool[bytes[i] % pool.length]
  return out
}

export interface Strength {
  label: string
  entropy: number
  score: number
  color: string
  crack: string
}

export function assessStrength(password: string, opts: GenOpts): Strength {
  let pool = 0
  if (opts.upper) pool += 26
  if (opts.lower) pool += 26
  if (opts.digits) pool += 10
  if (opts.symbols) pool += 32
  if (!pool) pool = 26

  const entropy = Math.round(password.length * Math.log2(pool))
  let label = 'Слабый'
  let color = '#f43f5e'
  let score = 18
  let crack = 'мгновенно'

  if (entropy >= 100) {
    label = 'Максимальный'
    color = '#34d399'
    score = 100
    crack = 'миллиарды лет'
  } else if (entropy >= 80) {
    label = 'Надёжный'
    color = '#22d3ee'
    score = 78
    crack = 'веков'
  } else if (entropy >= 50) {
    label = 'Средний'
    color = '#f59e0b'
    score = 48
    crack = 'дней'
  }

  return { label, entropy, score, color, crack }
}
