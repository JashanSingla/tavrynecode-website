import { useEffect, useState } from 'react'
import type { PlatformChoice } from './data'

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return reduced
}

type NavigatorWithUAData = Navigator & {
  userAgentData?: { mobile?: boolean; platform?: string }
}

function detectPlatform(): PlatformChoice {
  if (typeof navigator === 'undefined') return 'other'

  const nav = navigator as NavigatorWithUAData
  const ua = nav.userAgent.toLowerCase()
  const hints = `${nav.userAgentData?.platform ?? ''} ${nav.platform ?? ''}`.toLowerCase()
  const source = `${hints} ${ua}`

  // Phones, tablets, ChromeOS and iPadOS get the full download table, not a
  // guessed desktop build. Android and iPad UAs contain "Linux" or "Mac".
  if (nav.userAgentData?.mobile) return 'other'
  if (/android|iphone|ipad|ipod|windows phone|cros/.test(source)) return 'other'
  if (/mac/.test(hints) && nav.maxTouchPoints > 1) return 'other'

  if (/windows|win32|win64/.test(source)) return 'windows'
  if (/mac|darwin/.test(source)) return 'macos'
  if (/linux|x11/.test(source)) return 'linux'
  return 'other'
}

export function usePlatform(): PlatformChoice {
  // Start platform-neutral so server-rendered HTML hydrates without a mismatch,
  // then detect the real OS after mount.
  const [platform, setPlatform] = useState<PlatformChoice>('other')

  useEffect(() => {
    setPlatform(detectPlatform())
  }, [])

  return platform
}

export function useScrolled(threshold = 18): boolean {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return scrolled
}

export function useScrollProgress(): number {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0)
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return progress
}

export function useFinePointer(): boolean {
  const [fine, setFine] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setFine(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return fine
}
