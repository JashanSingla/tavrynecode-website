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
  // Default is ON (user can turn off). Actual playback starts on first explicit interaction.
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [soundPlaying, setSoundPlaying] = useState(false)
  const [soundPending, setSoundPending] = useState(false)
  const [soundHint, setSoundHint] = useState(
    'Forest ambience is on by default. It starts after your first interaction. Use this control to turn it off.',
  )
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
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0
    audio.loop = true

    const onError = () => {
      soundIntentRef.current = false
      setSoundPending(false)
      setSoundPlaying(false)
      setSoundEnabled(false)
      setSoundHint('Forest ambience could not be loaded.')
    }
    audio.addEventListener('error', onError)
    return () => {
      audio.removeEventListener('error', onError)
    }
  }, [])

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

  const playAmbience = async () => {
    const audio = audioRef.current
    if (!audio || soundPending || soundPlaying) return
    soundIntentRef.current = true
    setSoundPending(true)
    try {
      audio.loop = true
      if (audio.volume > AMBIENCE_TARGET_VOLUME) audio.volume = 0
      // Playback starts only from an explicit user interaction (gesture handlers/click).
      await audio.play()
      if (!soundIntentRef.current) {
        audio.pause()
        return
      }
      fadeVolume(audio, audio.volume, AMBIENCE_TARGET_VOLUME, AMBIENCE_FADE_MS)
      setSoundPlaying(true)
      setSoundEnabled(true)
      setSoundHint('Forest ambience is on by default. Click to turn it off.')
    } catch {
      soundIntentRef.current = false
      setSoundPlaying(false)
      // Keep enabled intent if this was an auto-attempt; user can click the control.
      setSoundHint('Sound is on by default. Click the sound control to enable playback.')
      try {
        audio.pause()
      } catch {
        /* ignore */
      }
    } finally {
      setSoundPending(false)
    }
  }

  const pauseAmbience = (userInitiated: boolean) => {
    soundIntentRef.current = false
    const audio = audioRef.current
    if (!audio) {
      setSoundPlaying(false)
      if (userInitiated) {
        setSoundEnabled(false)
        setSoundHint('Forest ambience is off. Click to turn it on.')
      }
      return
    }
    fadeVolume(audio, audio.volume, 0, AMBIENCE_FADE_MS, () => {
      audio.pause()
    })
    setSoundPlaying(false)
    if (userInitiated) {
      setSoundEnabled(false)
      setSoundHint('Forest ambience is off. Click to turn it on.')
    }
  }

  // Default ON: start on the first explicit site interaction (autoplay policies require a gesture).
  useEffect(() => {
    if (!soundEnabled || soundPlaying || soundPending) return

    const startOnGesture = (event: Event) => {
      const target = event.target as HTMLElement | null
      // Let the sound toggle handle its own click without a conflicting auto-start.
      if (target?.closest('[data-sound-toggle="true"]')) return
      void playAmbience()
    }

    window.addEventListener('pointerdown', startOnGesture, { passive: true })
    window.addEventListener('keydown', startOnGesture)
    window.addEventListener('touchstart', startOnGesture, { passive: true })
    return () => {
      window.removeEventListener('pointerdown', startOnGesture)
      window.removeEventListener('keydown', startOnGesture)
      window.removeEventListener('touchstart', startOnGesture)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [soundEnabled, soundPlaying, soundPending])

  const toggleSound = async () => {
    if (soundPending) return

    // Toggle enabled state. Default is ON; clicking turns it off.
    if (soundEnabled) {
      setSoundEnabled(false)
      pauseAmbience(true)
      return
    }

    setSoundEnabled(true)
    setSoundHint('Forest ambience is on. Click to turn it off.')
    await playAmbience()
  }

  const soundLabel = !soundEnabled ? 'Sound off' : soundPlaying ? 'Sound on' : 'Sound on'
  const soundAria = soundEnabled
    ? 'Turn forest ambience off'
    : 'Turn forest ambience on'

  return (
    <header className="nav" data-open={open ? 'true' : 'false'} data-scrolled={scrolled ? 'true' : 'false'}>
      <div className="shell nav__inner">
        <a className="nav__brand" href="#top" aria-label="Tavryne Code home">
          <span className="nav__brand-mark">
            <Logo size={24} />
          </span>
          <span className="nav__brand-copy">
            <span className="nav__name">
              Tavryne <span>Code</span>
            </span>
            <span className="nav__version" aria-label={`Latest release ${release.tag}`}>
              {release.tag}
            </span>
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
          <div className="nav__sound-wrap">
            <button
              type="button"
              className="nav__sound"
              data-on={soundEnabled ? 'true' : 'false'}
              data-playing={soundPlaying ? 'true' : 'false'}
              aria-pressed={soundEnabled}
              aria-label={soundAria}
              aria-describedby="nav-sound-tooltip"
              data-sound-toggle="true"
              onClick={() => void toggleSound()}
            >
              <span className="nav__sound-icon" aria-hidden="true">
                {soundEnabled ? <SoundOnIcon size={16} /> : <SoundOffIcon size={16} />}
              </span>
              <span className="nav__sound-label">{soundLabel}</span>
            </button>
            <span className="nav__tooltip" role="tooltip" id="nav-sound-tooltip">
              {soundHint}
            </span>
          </div>

          <a
            className="nav__icon-btn"
            href={LINKS.repo}
            target="_blank"
            rel="noreferrer"
            aria-label="Tavryne Code on GitHub"
            title="GitHub"
          >
            <GitHubIcon size={18} />
          </a>

          <a className="nav__download" href={downloadHref} aria-label={downloadLabel}>
            <DownloadIcon size={15} />
            <span className="nav__download-text">{downloadLabel}</span>
            <span className="nav__download-short">Download</span>
          </a>

          <button
            className="nav__menu"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>

      <span ref={progressRef} className="nav__progress" aria-hidden="true" />

      <div className="nav__mobile" id="mobile-menu" hidden={!open}>
        <div className="nav__mobile-inner">
          <div className="nav__mobile-head">
            <p className="nav__mobile-eyebrow">Menu</p>
            <p className="nav__mobile-sub">Navigate the site or adjust ambience.</p>
          </div>

          <nav className="nav__mobile-links" aria-label="Mobile">
            {NAV_LINKS.map((link, index) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                <span className="nav__mobile-index">0{index + 1}</span>
                <span className="nav__mobile-link-label">{link.label}</span>
                <ArrowUpRight size={18} className="nav__mobile-arrow" />
              </a>
            ))}
          </nav>

          <div className="nav__mobile-panel">
            <div className="nav__mobile-setting">
              <div className="nav__mobile-setting-copy">
                <span className="nav__mobile-setting-label">Forest ambience</span>
                <span className="nav__mobile-setting-note">{soundHint}</span>
              </div>
              <button
                type="button"
                className="nav__sound nav__sound--mobile"
                data-on={soundEnabled ? 'true' : 'false'}
                data-playing={soundPlaying ? 'true' : 'false'}
                aria-pressed={soundEnabled}
                aria-label={soundAria}
                data-sound-toggle="true"
                onClick={() => void toggleSound()}
              >
                <span className="nav__sound-icon" aria-hidden="true">
                  {soundEnabled ? <SoundOnIcon size={16} /> : <SoundOffIcon size={16} />}
                </span>
                <span className="nav__sound-label">{soundEnabled ? 'On' : 'Off'}</span>
              </button>
            </div>

            <a
              className="nav__mobile-secondary"
              href={LINKS.repo}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
            >
              <span className="nav__mobile-secondary-icon" aria-hidden="true">
                <GitHubIcon size={18} />
              </span>
              <span className="nav__mobile-secondary-copy">
                <span className="nav__mobile-secondary-label">GitHub</span>
                <span className="nav__mobile-secondary-note">Source, releases, and issues</span>
              </span>
              <ArrowUpRight size={16} className="nav__mobile-arrow" />
            </a>
          </div>

          <a
            className="btn btn--primary nav__mobile-cta"
            href={downloadHref}
            onClick={() => setOpen(false)}
          >
            <DownloadIcon size={17} />
            {downloadLabel}
          </a>

          <p className="nav__mobile-meta">
            <span>{release.tag}</span>
            <span className="nav__mobile-meta-dot" aria-hidden="true" />
            <span>Windows, macOS, Linux</span>
            <span className="nav__mobile-meta-dot" aria-hidden="true" />
            <span>GPL-3.0</span>
          </p>
        </div>
      </div>

      {/* Site ambience audio: tied to the website (not a separate external player UI). */}
      <audio
        ref={audioRef}
        className="nav__audio"
        src={AMBIENCE_SRC}
        loop
        preload="auto"
        playsInline
        aria-hidden="true"
        tabIndex={-1}
      />
    </header>
  )
}
