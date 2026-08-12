import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { THEMES, type Theme, type ThemeId } from './themes'

interface ThemeCtx {
  theme: Theme
  themeId: ThemeId
  setTheme: (id: ThemeId) => void
  isLight: boolean
}

const ThemeContext = createContext<ThemeCtx>({
  theme: THEMES.kali,
  themeId: 'kali',
  setTheme: () => {},
  isLight: false,
})

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeId, setThemeId] = useState<ThemeId>(() => {
    try {
      const saved = localStorage.getItem('passgen-theme')
      if (saved && saved in THEMES) return saved as ThemeId
    } catch {
      /* ignore */
    }
    return 'kali'
  })

  const theme = THEMES[themeId]

  const setTheme = (id: ThemeId) => {
    setThemeId(id)
    try {
      localStorage.setItem('passgen-theme', id)
    } catch {
      /* ignore */
    }
  }

  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--bg', theme.bg)
    root.style.setProperty('--bg-elevated', theme.bgElevated)
    root.style.setProperty('--surface', theme.surface)
    root.style.setProperty('--border', theme.border)
    root.style.setProperty('--text', theme.text)
    root.style.setProperty('--text-muted', theme.textMuted)
    root.style.setProperty('--accent', theme.accent)
    root.style.setProperty('--accent2', theme.accent2)
    root.style.setProperty('--accent3', theme.accent3)
    document.body.style.background = theme.bg
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme.bg)
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, themeId, setTheme, isLight: themeId === 'light' }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}
