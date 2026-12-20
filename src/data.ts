export type PlatformId = 'windows' | 'macos' | 'linux'
export type PlatformChoice = PlatformId | 'other'

export type Download = {
  label: string
  size: string
  url: string
  note?: string
}

export const LINKS = {
  repo: 'https://github.com/JashanSingla/tavrynecode',
  releases: 'https://github.com/JashanSingla/tavrynecode/releases',
  release: 'https://github.com/JashanSingla/tavrynecode/releases/tag/v1.1.2',
  checksums:
    'https://github.com/JashanSingla/tavrynecode/releases/download/v1.1.2/SHA256SUMS.txt',
  docs: 'https://github.com/JashanSingla/tavrynecode/tree/main/docs',
  architecture: 'https://github.com/JashanSingla/tavrynecode/blob/main/README.md',
  changelog: 'https://github.com/JashanSingla/tavrynecode/blob/main/CHANGELOG.md',
  roadmap: 'https://github.com/JashanSingla/tavrynecode/blob/main/ROADMAP.md',
  discussions: 'https://github.com/JashanSingla/tavrynecode/discussions',
  license: 'https://github.com/JashanSingla/tavrynecode/blob/main/LICENSE',
  issues: 'https://github.com/JashanSingla/tavrynecode/issues',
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
    requirement: 'macOS · Apple Silicon & Intel',
  },
  linux: {
    name: 'Linux',
    requirement: 'Linux · x64',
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
    id: 'tavryne-dark',
    name: 'TavryneDark',
    description: 'Ink and ivory with a warm ochre accent. The default.',
    colors: {
      bg: '#18191c',
      panel: '#151619',
      panel2: '#202226',
      line: '#2c2e33',
      text: '#dcd7cd',
      muted: '#aaa59b',
      keyword: '#d6aa7c',
      string: '#92c79a',
      type: '#93b6dc',
      number: '#dcb86e',
      comment: '#6f6b63',
      accent: '#c29466',
      selection: 'rgba(194, 148, 102, 0.22)',
      cursor: '#c29466',
      tab: '#151619',
      status: '#111214',
      green: '#92c79a',
      red: '#e8867a',
    },
  },
  {
    id: 'tavryne-cream',
    name: 'TavryneCream',
    description: 'Paper and ink with an umber accent for bright rooms.',
    colors: {
      bg: '#f6f3ec',
      panel: '#ede9e0',
      panel2: '#ffffff',
      line: '#d5cfc2',
      text: '#2b2925',
      muted: '#58534a',
      keyword: '#6c4526',
      string: '#285c33',
      type: '#2a5282',
      number: '#6b4c0e',
      comment: '#7a756c',
      accent: '#7d5230',
      selection: 'rgba(125, 82, 48, 0.16)',
      cursor: '#7d5230',
      tab: '#ede9e0',
      status: '#e6e1d6',
      green: '#285c33',
      red: '#95322a',
    },
  },
  {
    id: 'tavryne-mono',
    name: 'TavryneMono',
    description: 'Neutral greys, high focus. Red is reserved for errors.',
    colors: {
      bg: '#161616',
      panel: '#121212',
      panel2: '#202020',
      line: '#383838',
      text: '#e6e6e6',
      muted: '#a9a9a9',
      keyword: '#ffffff',
      string: '#c4c4c4',
      type: '#d4d4d4',
      number: '#d9c38c',
      comment: '#7e7e7e',
      accent: '#e2e2e2',
      selection: 'rgba(226, 226, 226, 0.16)',
      cursor: '#e2e2e2',
      tab: '#121212',
      status: '#0b0b0b',
      green: '#d4d4d4',
      red: '#ff6670',
    },
  },
  {
    id: 'tavryne-red',
    name: 'TavryneRed',
    description: 'Dark oxblood with a warm clay accent.',
    colors: {
      bg: '#1f1617',
      panel: '#1b1314',
      panel2: '#2a1f20',
      line: '#3d2e2f',
      text: '#e6dad6',
      muted: '#b7a7a2',
      keyword: '#dc8f83',
      string: '#9cc79f',
      type: '#9bb8d8',
      number: '#dcbc7a',
      comment: '#8a7a76',
      accent: '#c26e62',
      selection: 'rgba(194, 110, 98, 0.2)',
      cursor: '#c26e62',
      tab: '#1b1314',
      status: '#150f10',
      green: '#9cc79f',
      red: '#f0a27a',
    },
  },
  {
    id: 'tavryne-blue',
    name: 'TavryneBlue',
    description: 'Warm cream with a river-blue accent.',
    colors: {
      bg: '#f7efdf',
      panel: '#f1e7d6',
      panel2: '#f8eedb',
      line: '#d6c8b2',
      text: '#072033',
      muted: '#3d5266',
      keyword: '#035383',
      string: '#0b5852',
      type: '#075985',
      number: '#85300f',
      comment: '#6a7b88',
      accent: '#035b8c',
      selection: 'rgba(3, 91, 140, 0.14)',
      cursor: '#035b8c',
      tab: '#f1e7d6',
      status: '#e8dfce',
      green: '#0b5852',
      red: '#a51235',
    },
  },
  {
    id: 'tavryne-blue-dark',
    name: 'TavryneBlue Dark',
    description: 'Night water with a clear river-blue accent.',
    colors: {
      bg: '#131b26',
      panel: '#111e2a',
      panel2: '#1a2836',
      line: '#263848',
      text: '#cdd6f4',
      muted: '#9aabc0',
      keyword: '#7cc7ef',
      string: '#5fc9ab',
      type: '#7dd3fc',
      number: '#e8b06a',
      comment: '#6f8298',
      accent: '#358fcc',
      selection: 'rgba(53, 143, 204, 0.2)',
      cursor: '#358fcc',
      tab: '#111e2a',
      status: '#0e1922',
      green: '#5fc9ab',
      red: '#ef7d92',
    },
  },
  {
    id: 'tavryne-sky',
    name: 'TavryneSky',
    description: 'Dusk sky and clouds with a soft peach accent.',
    colors: {
      bg: '#1c1929',
      panel: '#191626',
      panel2: '#252136',
      line: '#332d47',
      text: '#e4def0',
      muted: '#b3abc6',
      keyword: '#f2b896',
      string: '#93cfa8',
      type: '#9fb6ec',
      number: '#e8c27a',
      comment: '#7f7895',
      accent: '#e9a07c',
      selection: 'rgba(233, 160, 124, 0.2)',
      cursor: '#e9a07c',
      tab: '#191626',
      status: '#15131f',
      green: '#93cfa8',
      red: '#f08a9a',
    },
  },
]

export const HERO_THEME = THEMES[0]

export const LANGUAGES = [
  { name: 'Rust', color: '#d6aa7c' },
  { name: 'TypeScript', color: '#93b6dc' },
  { name: 'Python', color: '#92c79a' },
  { name: 'Go', color: '#7cc7ef' },
  { name: 'C / C++', color: '#9fb6ec' },
  { name: 'Java', color: '#e8b06a' },
  { name: 'JavaScript', color: '#dcb86e' },
  { name: 'JSON', color: '#c29466' },
  { name: 'YAML', color: '#dc8f83' },
  { name: 'Markdown', color: '#aaa59b' },
  { name: 'Shell', color: '#92c79a' },
  { name: 'SQL', color: '#8fb8ff' },
]

export const FACTS = [
  'Built on GPUI',
  '3.2 MiB idle RAM',
  '22.1 MiB on disk',
  '200+ languages',
  '7 built-in themes',
  'AI agents (ACP)',
  'WizTree disk map',
  'GPL-3.0-or-later',
  'Single native binary',
]

export const SEO = {
  siteUrl: 'https://tavrynecode.vercel.app',
  name: 'Tavryne Code',
  title: 'Tavryne Code — Lightweight Code Editor in Rust | Rust GPUI Editor',
  description:
    'Tavryne Code is a lightweight code editor in Rust built with GPUI. A fast native VS Code alternative with low RAM use, AI agents, 200+ languages, themes, terminal, Git, and extensions.',
  keywords: [
    'Tavryne Code',
    'code editor in Rust',
    'Rust code editor',
    'Rust GPUI code editor',
    'GPUI code editor',
    'lightweight code editor',
    'fast code editor',
    'native code editor',
    'low RAM code editor',
    'VS Code alternative',
    'lightweight VS Code alternative',
    'better than VS Code for low RAM',
    'AI code editor',
    'Rust editor for Windows macOS Linux',
    'open source code editor',
  ],
}
