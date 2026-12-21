import { useEffect, useRef, useState } from 'react'
import { LINKS, PLATFORM_META } from '../data'
import { usePlatform, useScrolled } from '../hooks'
import { getPlatformDownloads, useRelease } from '../release'
import {
  ArrowUpRight,
  CloseIcon,
  DownloadIcon,
  GitHubIcon,
  Logo,
  MenuIcon,
  SoundOffIcon,
  SoundOnIcon,
} from './Icons'

const AMBIENCE_SRC = '/sound/forest_ambience.mp3'
const AMBIENCE_TARGET_VOLUME = 0.15
const AMBIENCE_FADE_MS = 700

const NAV_LINKS = [
  { href: '#weight', label: 'Performance' },
  { href: '#agents', label: 'AI' },
  { href: '#editing', label: 'Editor' },
  { href: '#themes', label: 'Themes' },
  { href: '#download', label: 'Download' },
  { href: '#faq', label: 'FAQ' },
]

export function Nav() {
  const platform = usePlatform()
  const scrolled = useScrolled(18)
  const [open, setOpen] = useState(false)
  const [soundOn, setSoundOn] = useState(false)
  const [soundPending, setSoundPending] = useState(false)
  const progressRef = useRef<HTMLSpanElement | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const fadeRafRef = useRef<number | null>(null)
  const soundIntentRef = useRef(false)
  const release = useRelease()
  const downloads = platform === 'other' ? null : getPlatformDownloads(release, platform)
  const downloadHref = downloads?.primary.url ?? release.htmlUrl
  const downloadLabel =
    platform === 'other' ? 'Download' : `Download for ${PLATFORM_META[platform].name}`

  useEffect(() => {
    const bar = progressRef.current
    if (!bar) return

    let raf = 0
    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      bar.style.transform = `scaleX(${progress})`
    }
    const onScroll = () => {
      if (raf) return
      raf = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [])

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

  useEffect(() => {
    return () => {
      soundIntentRef.current = false
      if (fadeRafRef.current != null) {
        window.cancelAnimationFrame(fadeRafRef.current)
        fadeRafRef.current = null
      }
      const audio = audioRef.current
      if (audio) {
        audio.pause()
        audio.src = ''
        audio.load()
        audioRef.current = null
      }
    }
  }, [])

  const stopFade = () => {
    if (fadeRafRef.current != null) {
      window.cancelAnimationFrame(fadeRafRef.current)
      fadeRafRef.current = null
    }
  }

  const fadeVolume = (
    audio: HTMLAudioElement,
    from: number,
    to: number,
    duration: number,
    onDone?: () => void,
  ) => {
    stopFade()
    const start = performance.now()
    const safeFrom = Math.min(1, Math.max(0, from))
    const safeTo = Math.min(1, Math.max(0, to))
    const step = (now: number) => {
      const t = duration <= 0 ? 1 : Math.min(1, (now - start) / duration)
      // Ease-out for natural fade.
      const eased = 1 - Math.pow(1 - t, 3)
      const next = safeFrom + (safeTo - safeFrom) * eased
      audio.volume = Math.min(1, Math.max(0, next))
      if (t < 1) {
        fadeRafRef.current = window.requestAnimationFrame(step)
      } else {
        fadeRafRef.current = null
        onDone?.()
      }
    }
    audio.volume = safeFrom
    fadeRafRef.current = window.requestAnimationFrame(step)
  }

  const ensureAudio = () => {
    let audio = audioRef.current
    if (audio) return audio
    audio = new Audio(AMBIENCE_SRC)
    audio.loop = true
    audio.preload = 'auto'
    audio.volume = 0
    audio.addEventListener('error', () => {
      // Keep UI truthful if playback/file fails.
      soundIntentRef.current = false
      setSoundPending(false)
      setSoundOn(false)
    })
    audioRef.current = audio
    return audio
  }

  const toggleSound = async () => {
    if (soundPending) return

    if (soundOn) {
      soundIntentRef.current = false
      const audio = audioRef.current
      if (!audio) {
        setSoundOn(false)
        return
      }
      fadeVolume(audio, audio.volume, 0, AMBIENCE_FADE_MS, () => {
        audio.pause()
        // Keep position/loop state; next play resumes the same ambience.
      })
      setSoundOn(false)
      return
    }

    const audio = ensureAudio()
    soundIntentRef.current = true
    setSoundPending(true)
    try {
      audio.loop = true
      audio.volume = 0
      // Start only after explicit user interaction (this click handler).
      await audio.play()
      if (!soundIntentRef.current) {
        audio.pause()
        return
      }
      fadeVolume(audio, audio.volume, AMBIENCE_TARGET_VOLUME, AMBIENCE_FADE_MS)
      setSoundOn(true)
    } catch {
      soundIntentRef.current = false
      setSoundOn(false)
      try {
        audio.pause()
      } catch {
        /* ignore */
      }
    } finally {
      setSoundPending(false)
    }
  }

  return (
    <header className="nav" data-open={open ? 'true' : 'false'} data-scrolled={scrolled ? 'true' : 'false'}>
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
          <button
            type="button"
            className="nav__sound"
            data-on={soundOn ? 'true' : 'false'}
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Mute forest ambience' : 'Play forest ambience'}
            title={soundOn ? 'Sound on' : 'Sound off'}
            onClick={() => void toggleSound()}
            disabled={soundPending}
          >
            {soundOn ? <SoundOnIcon size={17} /> : <SoundOffIcon size={17} />}
            <span className="nav__sound-label" aria-hidden="true">
              {soundOn ? 'Sound' : 'Muted'}
            </span>
          </button>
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

      <span ref={progressRef} className="nav__progress" aria-hidden="true" />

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
          <button
            type="button"
            className="nav__sound nav__sound--mobile"
            data-on={soundOn ? 'true' : 'false'}
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Mute forest ambience' : 'Play forest ambience'}
            onClick={() => void toggleSound()}
            disabled={soundPending}
          >
            {soundOn ? <SoundOnIcon size={17} /> : <SoundOffIcon size={17} />}
            <span>{soundOn ? 'Forest ambience on' : 'Forest ambience off'}</span>
          </button>
          <a
            className="btn btn--primary nav__mobile-cta"
            href={downloadHref}
            onClick={() => setOpen(false)}
          >
            <DownloadIcon size={17} />
            {downloadLabel}
          </a>
          <p className="nav__mobile-meta">
            {release.tag} <span>·</span> Windows, macOS, Linux <span>·</span> GPL-3.0
          </p>
        </nav>
      </div>
    </header>
  )
}
