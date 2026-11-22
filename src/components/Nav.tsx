import { useEffect, useState } from 'react'
import { LINKS, PLATFORM_META } from '../data'
import { usePlatform, useScrollProgress } from '../hooks'
import { getPlatformDownloads, useRelease } from '../release'
import {
  ArrowUpRight,
  CloseIcon,
  DownloadIcon,
  GitHubIcon,
  Logo,
  MenuIcon,
} from './Icons'

const NAV_LINKS = [
  { href: '#weight', label: 'Weight' },
  { href: '#editing', label: 'Editing' },
  { href: '#architecture', label: 'Architecture' },
  { href: '#themes', label: 'Themes' },
  { href: '#download', label: 'Download' },
  { href: '#faq', label: 'FAQ' },
]

export function Nav() {
  const progress = useScrollProgress()
  const platform = usePlatform()
  const [open, setOpen] = useState(false)
  const release = useRelease()
  const downloads = platform === 'other' ? null : getPlatformDownloads(release, platform)
  const downloadHref = downloads?.primary.url ?? release.htmlUrl
  const downloadLabel =
    platform === 'other' ? 'Download' : `Download for ${PLATFORM_META[platform].name}`

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className="nav" data-open={open ? 'true' : 'false'}>
      <div className="shell nav__inner">
        <a className="nav__brand" href="#top" aria-label="Tavryne Code home">
          <Logo size={26} />
          <span className="nav__name">
            Tavryne <span>Code</span>
          </span>
          <span className="nav__version" aria-label={`Latest release ${release.tag}`}>
            {release.tag}
          </span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <a
            className="nav__ghost"
            href={LINKS.repo}
            target="_blank"
            rel="noreferrer"
            aria-label="Tavryne Code on GitHub"
          >
            <GitHubIcon size={18} />
          </a>
          <a
            className="btn btn--primary btn--sm nav__cta"
            href={downloadHref}
            aria-label={downloadLabel}
          >
            <DownloadIcon size={15} />
            <span className="nav__cta-text">{downloadLabel}</span>
          </a>
          <button
            className="nav__menu"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      <span
        className="nav__progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      <div className="nav__mobile" id="mobile-menu" hidden={!open}>
        <nav className="nav__mobile-inner" aria-label="Mobile">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
              <ArrowUpRight size={18} />
            </a>
          ))}
          <a href={LINKS.repo} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
            GitHub
            <ArrowUpRight size={18} />
          </a>
          <a
            className="btn btn--primary nav__mobile-cta"
            href={downloadHref}
            onClick={() => setOpen(false)}
          >
            <DownloadIcon size={17} />
            {downloadLabel}
          </a>
          <p className="nav__mobile-meta">
            {release.tag} <span>·</span> Windows, macOS, Linux <span>·</span> MIT
          </p>
        </nav>
      </div>
    </header>
  )
}
