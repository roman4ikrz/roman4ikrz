export type ThemeId = 'kali' | 'neon' | 'minimal' | 'cyberpunk' | 'light' | 'dark'

export interface Theme {
  id: ThemeId
  name: string
  tagline: string
  bg: string
  bgElevated: string
  surface: string
  border: string
  text: string
  textMuted: string
  accent: string
  accent2: string
  accent3: string
  gradient: string
  rainColors: string[]
  rainGlyphs: 'code' | 'matrix' | 'binary'
  rainGlow: boolean
  swatch: string[]
}

export const THEMES: Record<ThemeId, Theme> = {
  kali: {
    id: 'kali',
    name: 'Kali Linux',
    tagline: 'Графит и холодный синий',
    bg: '#0b0e14',
    bgElevated: '#11151d',
    surface: 'rgba(86,143,255,0.05)',
    border: 'rgba(86,143,255,0.16)',
    text: '#e6edf6',
    textMuted: 'rgba(230,237,246,0.55)',
    accent: '#3a8eff',
    accent2: '#00d4ff',
    accent3: '#367bf0',
    gradient: 'linear-gradient(135deg,#367bf0,#00d4ff)',
    rainColors: ['rgba(58,142,255,', 'rgba(0,212,255,', 'rgba(96,165,250,'],
    rainGlyphs: 'code',
    rainGlow: true,
    swatch: ['#3a8eff', '#00d4ff', '#1e3a5f'],
  },
  neon: {
    id: 'neon',
    name: 'Неон',
    tagline: 'Электрические градиенты',
    bg: '#06040f',
    bgElevated: '#0e0a1f',
    surface: 'rgba(255,255,255,0.04)',
    border: 'rgba(180,140,255,0.18)',
    text: '#f4f0ff',
    textMuted: 'rgba(244,240,255,0.55)',
    accent: '#d946ef',
    accent2: '#22d3ee',
    accent3: '#a855f7',
    gradient: 'linear-gradient(135deg,#d946ef,#22d3ee)',
    rainColors: ['rgba(217,70,239,', 'rgba(34,211,238,', 'rgba(168,85,247,'],
    rainGlyphs: 'code',
    rainGlow: true,
    swatch: ['#d946ef', '#22d3ee', '#a855f7'],
  },
  minimal: {
    id: 'minimal',
    name: 'Минимализм',
    tagline: 'Чистота и воздух',
    bg: '#0c0c0e',
    bgElevated: '#141417',
    surface: 'rgba(255,255,255,0.03)',
    border: 'rgba(255,255,255,0.10)',
    text: '#ededef',
    textMuted: 'rgba(237,237,239,0.5)',
    accent: '#e5e5e8',
    accent2: '#a1a1aa',
    accent3: '#71717a',
    gradient: 'linear-gradient(135deg,#fafafa,#a1a1aa)',
    rainColors: ['rgba(255,255,255,', 'rgba(200,200,210,'],
    rainGlyphs: 'binary',
    rainGlow: false,
    swatch: ['#fafafa', '#a1a1aa', '#52525b'],
  },
  cyberpunk: {
    id: 'cyberpunk',
    name: 'Киберпанк',
    tagline: '2077 вибрации',
    bg: '#0a0010',
    bgElevated: '#16041c',
    surface: 'rgba(255,0,128,0.05)',
    border: 'rgba(255,224,0,0.22)',
    text: '#fdf6e3',
    textMuted: 'rgba(253,246,227,0.55)',
    accent: '#ffe000',
    accent2: '#ff0080',
    accent3: '#00f0ff',
    gradient: 'linear-gradient(135deg,#ffe000,#ff0080)',
    rainColors: ['rgba(255,224,0,', 'rgba(255,0,128,', 'rgba(0,240,255,'],
    rainGlyphs: 'matrix',
    rainGlow: true,
    swatch: ['#ffe000', '#ff0080', '#00f0ff'],
  },
  light: {
    id: 'light',
    name: 'Светлая',
    tagline: 'Дневной режим',
    bg: '#f4f5f9',
    bgElevated: '#ffffff',
    surface: 'rgba(15,23,42,0.03)',
    border: 'rgba(15,23,42,0.10)',
    text: '#0f172a',
    textMuted: 'rgba(15,23,42,0.55)',
    accent: '#2563eb',
    accent2: '#7c3aed',
    accent3: '#0891b2',
    gradient: 'linear-gradient(135deg,#2563eb,#7c3aed)',
    rainColors: ['rgba(37,99,235,', 'rgba(124,58,237,', 'rgba(8,145,178,'],
    rainGlyphs: 'code',
    rainGlow: false,
    swatch: ['#2563eb', '#7c3aed', '#0891b2'],
  },
  dark: {
    id: 'dark',
    name: 'Тёмная',
    tagline: 'Классика ночи',
    bg: '#070710',
    bgElevated: '#0d0d1a',
    surface: 'rgba(255,255,255,0.03)',
    border: 'rgba(255,255,255,0.10)',
    text: '#ffffff',
    textMuted: 'rgba(255,255,255,0.55)',
    accent: '#22d3ee',
    accent2: '#8b5cf6',
    accent3: '#34d399',
    gradient: 'linear-gradient(135deg,#22d3ee,#8b5cf6)',
    rainColors: ['rgba(34,211,238,', 'rgba(139,92,246,', 'rgba(52,211,153,'],
    rainGlyphs: 'code',
    rainGlow: true,
    swatch: ['#22d3ee', '#8b5cf6', '#34d399'],
  },
}

export const THEME_ORDER: ThemeId[] = ['kali', 'neon', 'cyberpunk', 'dark', 'minimal', 'light']
