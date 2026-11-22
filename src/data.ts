export type PlatformId = 'windows' | 'macos' | 'linux'
export type PlatformChoice = PlatformId | 'other'

export type Download = {
  label: string
  size: string
  url: string
  note?: string
}

export const LINKS = {
  repo: 'https://github.com/pjprogrammers/tavrynecode',
  releases: 'https://github.com/pjprogrammers/tavrynecode/releases',
  release: 'https://github.com/pjprogrammers/tavrynecode/releases/tag/v1.1.2',
  checksums:
    'https://github.com/pjprogrammers/tavrynecode/releases/download/v1.1.2/SHA256SUMS.txt',
  docs: 'https://github.com/pjprogrammers/tavrynecode/tree/main/docs',
  architecture: 'https://github.com/pjprogrammers/tavrynecode/blob/main/docs/architecture.md',
  coderun: 'https://github.com/pjprogrammers/tavrynecode/blob/main/docs/coderun.md',
  formatting: 'https://github.com/pjprogrammers/tavrynecode/blob/main/docs/formatting.md',
  keybindings: 'https://github.com/pjprogrammers/tavrynecode/blob/main/docs/keybindings.md',
  portability: 'https://github.com/pjprogrammers/tavrynecode/blob/main/docs/portability.md',
  themes: 'https://github.com/pjprogrammers/tavrynecode/blob/main/docs/themes.md',
  license: 'https://github.com/pjprogrammers/tavrynecode/blob/main/LICENSE',
  issues: 'https://github.com/pjprogrammers/tavrynecode/issues',
}

export const PLATFORM_META: Record<
  PlatformId,
  { name: string; requirement: string }
> = {
  windows: {
    name: 'Windows',
    requirement: '10/11 · x64',
  },
  macos: {
    name: 'macOS',
    requirement: '11+ · Intel & Apple Silicon',
  },
  linux: {
    name: 'Linux',
    requirement: 'Debian 12 / Ubuntu 22.04+ · x64',
  },
}

export const PLATFORM_ORDER: PlatformId[] = ['windows', 'macos', 'linux']

export type EditorTheme = {
  id: string
  name: string
  description: string
  colors: {
    bg: string
    panel: string
    panel2: string
    line: string
    text: string
    muted: string
    keyword: string
    string: string
    type: string
    number: string
    comment: string
    accent: string
    selection: string
    cursor: string
    tab: string
    status: string
    green: string
    red: string
  }
}

export const THEMES: EditorTheme[] = [
  {
    id: 'midnight',
    name: 'Midnight',
    description: 'Deep blue-black with ultraviolet tokens. The default.',
    colors: {
      bg: '#0c0e15',
      panel: '#10131c',
      panel2: '#151925',
      line: '#232838',
      text: '#e8e6f0',
      muted: '#7d8195',
      keyword: '#b49cff',
      string: '#7fd6c2',
      type: '#8fa8ff',
      number: '#ffb86b',
      comment: '#5f6478',
      accent: '#9875ff',
      selection: 'rgba(152, 117, 255, 0.18)',
      cursor: '#b49cff',
      tab: '#10131c',
      status: '#0a0c12',
      green: '#65c995',
      red: '#ff7a7a',
    },
  },
  {
    id: 'obsidian',
    name: 'Obsidian',
    description: 'Neutral black, warm amber, no blue light.',
    colors: {
      bg: '#0b0b0c',
      panel: '#111113',
      panel2: '#17171a',
      line: '#26262b',
      text: '#ece9e2',
      muted: '#85827a',
      keyword: '#ffb86b',
      string: '#a8d08d',
      type: '#d8c3a5',
      number: '#ff9f6b',
      comment: '#66635c',
      accent: '#ffb86b',
      selection: 'rgba(255, 184, 107, 0.16)',
      cursor: '#ffb86b',
      tab: '#111113',
      status: '#090909',
      green: '#a8d08d',
      red: '#ff7a7a',
    },
  },
  {
    id: 'light',
    name: 'Light',
    description: 'Warm paper, ink text, for rooms with windows.',
    colors: {
      bg: '#f4f1e8',
      panel: '#ece8dc',
      panel2: '#e4dfd2',
      line: '#d2ccbd',
      text: '#23252b',
      muted: '#6b6a66',
      keyword: '#6a4fd0',
      string: '#2f7d63',
      type: '#2e5fb0',
      number: '#a85a1f',
      comment: '#8c887c',
      accent: '#6a4fd0',
      selection: 'rgba(106, 79, 208, 0.14)',
      cursor: '#6a4fd0',
      tab: '#ece8dc',
      status: '#e4dfd2',
      green: '#2f7d63',
      red: '#b53a3a',
    },
  },
  {
    id: 'ocean',
    name: 'Ocean',
    description: 'Deep teal with a bright aqua cursor.',
    colors: {
      bg: '#071518',
      panel: '#0a1d21',
      panel2: '#0e262b',
      line: '#1c3a40',
      text: '#dff2ef',
      muted: '#7f9b9a',
      keyword: '#6fe0d0',
      string: '#ffd479',
      type: '#8fb8ff',
      number: '#ff9f7a',
      comment: '#557472',
      accent: '#6fe0d0',
      selection: 'rgba(111, 224, 208, 0.16)',
      cursor: '#6fe0d0',
      tab: '#0a1d21',
      status: '#051012',
      green: '#6fe0d0',
      red: '#ff7a7a',
    },
  },
]

export const HERO_THEME = THEMES[1]

export const LANGUAGES = [
  { name: 'Rust', color: '#ffb86b' },
  { name: 'C', color: '#8fa8ff' },
  { name: 'C++', color: '#8fa8ff' },
  { name: 'Python', color: '#ffd479' },
  { name: 'Java', color: '#ff9f6b' },
  { name: 'JavaScript', color: '#ffd479' },
  { name: 'TypeScript', color: '#6d8dff' },
  { name: 'HTML', color: '#ff8a6b' },
  { name: 'CSS', color: '#7fd6c2' },
  { name: 'JSON', color: '#b49cff' },
  { name: 'TOML', color: '#ffb86b' },
  { name: 'YAML', color: '#c9b6ff' },
  { name: 'Markdown', color: '#9b9aa9' },
  { name: 'Bash', color: '#65c995' },
  { name: 'SQL', color: '#8fd3e8' },
  { name: 'R', color: '#8fb8ff' },
]

export const FACTS = [
  'No Electron',
  'No Chromium',
  '16 languages',
  '4 themes',
  'Integrated terminal',
  'Portable mode',
  'CodeRun built in',
  'MIT licensed',
  'Single native binary',
]
