import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import type { Download, PlatformId } from './data'
import { LINKS } from './data'

export type ReleaseAsset = {
  name: string
  size: number
  url: string
}

export type ReleaseAssets = {
  windowsInstaller?: ReleaseAsset
  windowsZip?: ReleaseAsset
  macosDmg?: ReleaseAsset
  macosZip?: ReleaseAsset
  linuxDeb?: ReleaseAsset
  linuxAppImage?: ReleaseAsset
  linuxTarball?: ReleaseAsset
  checksums?: ReleaseAsset
}

export type ReleaseInfo = {
  tag: string
  version: string
  publishedAt: string
  htmlUrl: string
  assets: ReleaseAssets
  source: 'live' | 'fallback'
}

const API_URL =
  'https://api.github.com/repos/pjprogrammers/tavrynecode/releases/latest'
const DOWNLOAD_PREFIX =
  'https://github.com/pjprogrammers/tavrynecode/releases/download/'
const RELEASE_PREFIX = 'https://github.com/pjprogrammers/tavrynecode/releases'
const CACHE_KEY = 'tavryne:latest-release'
const CACHE_TTL = 30 * 60 * 1000

const FALLBACK_RELEASE: ReleaseInfo = {
  tag: 'v1.1.2',
  version: '1.1.2',
  publishedAt: '2026-11-22T05:13:11Z',
  htmlUrl: LINKS.release,
  source: 'fallback',
  assets: {
    windowsInstaller: {
      name: 'TavryneCode-Setup-1.1.2-x64.exe',
      size: 5684175,
      url: `${DOWNLOAD_PREFIX}v1.1.2/TavryneCode-Setup-1.1.2-x64.exe`,
    },
    windowsZip: {
      name: 'TavryneCode-1.1.2-Windows-x64.zip',
      size: 5255314,
      url: `${DOWNLOAD_PREFIX}v1.1.2/TavryneCode-1.1.2-Windows-x64.zip`,
    },
    macosDmg: {
      name: 'TavryneCode-1.1.2-universal.dmg',
      size: 11395042,
      url: `${DOWNLOAD_PREFIX}v1.1.2/TavryneCode-1.1.2-universal.dmg`,
    },
    macosZip: {
      name: 'TavryneCode-1.1.2-universal.zip',
      size: 10536570,
      url: `${DOWNLOAD_PREFIX}v1.1.2/TavryneCode-1.1.2-universal.zip`,
    },
    linuxDeb: {
      name: 'tavryne-code_1.1.2_amd64.deb',
      size: 5301112,
      url: `${DOWNLOAD_PREFIX}v1.1.2/tavryne-code_1.1.2_amd64.deb`,
    },
    linuxAppImage: {
      name: 'TavryneCode-1.1.2-Linux-x64.AppImage',
      size: 7281144,
      url: `${DOWNLOAD_PREFIX}v1.1.2/TavryneCode-1.1.2-Linux-x64.AppImage`,
    },
    linuxTarball: {
      name: 'TavryneCode-1.1.2-Linux-x64.tar.gz',
      size: 6790415,
      url: `${DOWNLOAD_PREFIX}v1.1.2/TavryneCode-1.1.2-Linux-x64.tar.gz`,
    },
    checksums: {
      name: 'SHA256SUMS.txt',
      size: 693,
      url: `${DOWNLOAD_PREFIX}v1.1.2/SHA256SUMS.txt`,
    },
  },
}

const ReleaseContext = createContext<ReleaseInfo>(FALLBACK_RELEASE)

type AssetKey = keyof ReleaseAssets

function classifyAsset(name: string): AssetKey | null {
  const lower = name.toLowerCase()
  if (lower.includes('sha256')) return 'checksums'
  if (lower.endsWith('.exe')) return 'windowsInstaller'
  if (lower.endsWith('.deb')) return 'linuxDeb'
  if (lower.endsWith('.appimage')) return 'linuxAppImage'
  if (lower.endsWith('.dmg')) return 'macosDmg'
  if (lower.endsWith('.tar.gz') || lower.endsWith('.tgz')) return 'linuxTarball'
  if (lower.endsWith('.zip')) {
    if (lower.includes('windows')) return 'windowsZip'
    if (lower.includes('universal') || lower.includes('macos') || lower.includes('darwin')) {
      return 'macosZip'
    }
  }
  return null
}

function mapRelease(payload: unknown): ReleaseInfo | null {
  if (!payload || typeof payload !== 'object') return null
  const data = payload as {
    tag_name?: unknown
    html_url?: unknown
    published_at?: unknown
    assets?: unknown
  }
  if (typeof data.tag_name !== 'string' || !data.tag_name) return null

  const assets: ReleaseAssets = {}
  if (Array.isArray(data.assets)) {
    for (const raw of data.assets) {
      if (!raw || typeof raw !== 'object') continue
      const asset = raw as {
        name?: unknown
        size?: unknown
        browser_download_url?: unknown
      }
      if (
        typeof asset.name !== 'string' ||
        typeof asset.browser_download_url !== 'string' ||
        !asset.browser_download_url.startsWith(DOWNLOAD_PREFIX)
      ) {
        continue
      }
      const key = classifyAsset(asset.name)
      if (key && !assets[key]) {
        assets[key] = {
          name: asset.name,
          size: typeof asset.size === 'number' ? asset.size : 0,
          url: asset.browser_download_url,
        }
      }
    }
  }

  const tag = data.tag_name
  const htmlUrl =
    typeof data.html_url === 'string' && data.html_url.startsWith(RELEASE_PREFIX)
      ? data.html_url
      : `${RELEASE_PREFIX}/tag/${tag}`

  return {
    tag,
    version: tag.replace(/^v/i, ''),
    publishedAt: typeof data.published_at === 'string' ? data.published_at : '',
    htmlUrl,
    assets,
    source: 'live',
  }
}

function isReleaseInfo(value: unknown): value is ReleaseInfo {
  if (!value || typeof value !== 'object') return false
  const candidate = value as Partial<ReleaseInfo>
  return (
    typeof candidate.tag === 'string' &&
    typeof candidate.version === 'string' &&
    typeof candidate.htmlUrl === 'string' &&
    typeof candidate.assets === 'object' &&
    candidate.assets !== null
  )
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return ''
  const mib = bytes / (1024 * 1024)
  if (mib >= 1) return `${mib.toFixed(1)} MB`
  const kib = bytes / 1024
  return `${Math.max(1, Math.round(kib))} KB`
}

export function getPortableSize(release: ReleaseInfo): string {
  return release.assets.windowsZip
    ? formatBytes(release.assets.windowsZip.size)
    : '4.1 MB'
}

function toDownload(
  asset: ReleaseAsset | undefined,
  label: string,
  note?: string,
): Download | null {
  if (!asset) return null
  return { label, size: formatBytes(asset.size), url: asset.url, note }
}

export function getPlatformDownloads(
  release: ReleaseInfo,
  platform: PlatformId,
): { primary: Download; alternates: Download[] } {
  const fallback: Download = {
    label: 'All releases',
    size: '',
    url: release.htmlUrl,
  }
  const a = release.assets

  if (platform === 'windows') {
    const primary = toDownload(a.windowsInstaller, 'Installer')
    const portable = toDownload(
      a.windowsZip,
      'Portable ZIP',
      'No install. Settings beside the exe.',
    )
    const alternates = [portable].filter((item): item is Download => Boolean(item))
    return {
      primary: primary ?? alternates.shift() ?? fallback,
      alternates,
    }
  }

  if (platform === 'macos') {
    const primary = toDownload(a.macosDmg, 'Universal DMG')
    const zip = toDownload(a.macosZip, 'Application ZIP')
    const alternates = [zip].filter((item): item is Download => Boolean(item))
    return {
      primary: primary ?? alternates.shift() ?? fallback,
      alternates,
    }
  }

  const primary = toDownload(a.linuxDeb, 'Debian package')
  const alternates = [
    toDownload(a.linuxAppImage, 'AppImage'),
    toDownload(a.linuxTarball, 'Portable tarball'),
  ].filter((item): item is Download => Boolean(item))
  return {
    primary: primary ?? alternates.shift() ?? fallback,
    alternates,
  }
}

const WEIGHT_DEFS: { key: AssetKey; label: string }[] = [
  { key: 'windowsZip', label: 'Windows ZIP' },
  { key: 'linuxDeb', label: 'Debian package' },
  { key: 'windowsInstaller', label: 'Windows installer' },
  { key: 'macosDmg', label: 'macOS universal DMG' },
]

export type WeightBar = { label: string; mb: number }

export function getWeightBars(release: ReleaseInfo): WeightBar[] {
  return WEIGHT_DEFS.flatMap(({ key, label }) => {
    const asset = release.assets[key]
    if (!asset || asset.size <= 0) return []
    const mb = Number((asset.size / (1024 * 1024)).toFixed(1))
    return mb > 0 ? [{ label, mb }] : []
  })
}

export function getFacts(release: ReleaseInfo): string[] {
  return [
    `${getPortableSize(release)} portable`,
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
}

export function ReleaseProvider({ children }: { children: ReactNode }) {
  const [release, setRelease] = useState<ReleaseInfo>(FALLBACK_RELEASE)

  useEffect(() => {
    let cancelled = false
    const controller = new AbortController()

    try {
      const raw = window.sessionStorage.getItem(CACHE_KEY)
      if (raw) {
        const entry = JSON.parse(raw) as { at?: unknown; release?: unknown }
        if (
          typeof entry.at === 'number' &&
          Date.now() - entry.at < CACHE_TTL &&
          isReleaseInfo(entry.release)
        ) {
          setRelease(entry.release)
        }
      }
    } catch {
      // A blocked or full storage API is not a reason to fail the page.
    }

    fetch(API_URL, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    })
      .then((response) =>
        response.ok
          ? response.json()
          : Promise.reject(new Error(`GitHub API ${response.status}`)),
      )
      .then((payload: unknown) => {
        if (cancelled) return
        const mapped = mapRelease(payload)
        if (!mapped) return
        setRelease(mapped)
        try {
          window.sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ at: Date.now(), release: mapped }),
          )
        } catch {
          // Caching is an optimization, never a requirement.
        }
      })
      .catch(() => {
        // Keep the last cached or bundled release when the API is unavailable.
      })

    return () => {
      cancelled = true
      controller.abort()
    }
  }, [])

  return <ReleaseContext.Provider value={release}>{children}</ReleaseContext.Provider>
}

export function useRelease(): ReleaseInfo {
  return useContext(ReleaseContext)
}
