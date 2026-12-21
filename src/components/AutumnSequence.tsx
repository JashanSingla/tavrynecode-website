import { useEffect, useRef, useState } from 'react'

const TOTAL_FRAMES = 768
const INITIAL_FRAMES = 150
const READY_FRAMES = 36
const FRAME_PATH = '/frames/autumn/frame_'
const FRAME_EXT = '.jpg'

/**
 * Scene boundaries identified by visually inspecting the extracted frames
 * (contact sheets generated from /public/frames/autumn/frame_0001..0768.jpg).
 *
 * Scene 1 (Hero autumn tree):            ~1-210
 * Scene 2 (Autumn woodland):             ~211-320
 * Scene 3 (Individual floating leaf):    ~321-500
 * Scene 4 (Autumn ground/exposed roots): ~501-660
 * Scene 5 (Floating autumn foliage):     ~661-768
 *
 * The full 768-frame sequence is mapped linearly to full-page scroll progress
 * (0-1 -> 1-768). Across the existing section order (Hero, Weight, Agents,
 * Editing, Details, Terminal, Architecture, Themes, Run, Downloads, FAQ,
 * Footer) this naturally places: tree/hero at top, woodland through early
 * sections, floating leaf through mid sections, roots through tools/arch,
 * and floating foliage through the closing/download/footer sections.
 */

function frameUrl(index: number): string {
  return `${FRAME_PATH}${String(index).padStart(4, '0')}${FRAME_EXT}`
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

function frameFromProgress(progress: number): number {
  // Spec: Map ScrollTrigger progress (0-1) directly to frames (1-768).
  // Calculate the frame using Math.floor(progress * (totalFrames - 1)).
  const index = Math.floor(clamp(progress, 0, 1) * (TOTAL_FRAMES - 1))
  return index + 1
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function isMobileViewport(): boolean {
  return window.matchMedia('(max-width: 820px)').matches || window.innerWidth < 820
}

function targetDpr(): number {
  const dpr = window.devicePixelRatio || 1
  // Reduce rendering resolution on mobile when appropriate.
  if (isMobileViewport()) return Math.min(dpr, 1.25)
  return Math.min(dpr, 2)
}

function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number,
) {
  const iw = img.naturalWidth || img.width
  const ih = img.naturalHeight || img.height
  if (!iw || !ih || !canvasWidth || !canvasHeight) return

  // Cover crop preserving original 16:9 aspect ratio (no stretching).
  const scale = Math.max(canvasWidth / iw, canvasHeight / ih)
  const sw = canvasWidth / scale
  const sh = canvasHeight / scale
  const sx = (iw - sw) / 2
  const sy = (ih - sh) / 2

  ctx.clearRect(0, 0, canvasWidth, canvasHeight)
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvasWidth, canvasHeight)
}

export function AutumnSequence() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const loaderRef = useRef<HTMLDivElement | null>(null)
  const valueRef = useRef<HTMLSpanElement | null>(null)
  const fillRef = useRef<HTMLSpanElement | null>(null)
  const barRef = useRef<HTMLDivElement | null>(null)
  const [mounted, setMounted] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let destroyed = false
    let cleanup = () => {}

    void (async () => {
      const [gsapModule, stModule, lenisModule] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
        import('lenis'),
      ])
      if (destroyed) return

      const gsap = (gsapModule as any).gsap ?? (gsapModule as any).default
      const ScrollTrigger = (stModule as any).ScrollTrigger ?? (stModule as any).default
      const Lenis = (lenisModule as any).default ?? (lenisModule as any).Lenis
      gsap.registerPlugin(ScrollTrigger)

      const context = canvas.getContext('2d', { alpha: false })
      if (!context) {
        setReady(true)
        return
      }

      const images: Array<HTMLImageElement | undefined> = new Array(TOTAL_FRAMES + 1)
      const requested = new Set<number>()
      const decoded = new Set<number>()
      const failed = new Set<number>()

      let settledInitial = 0
      let initialReady = false
      let currentFrame = 1
      let drawnFrame = 0
      let desiredFrame = 1
      let lastProgress = 0
      let scrollDirection = 1
      let rafId = 0
      let pendingDraw = false
      let activeLoads = 0
      let backgroundStarted = false
      let readyTimeout = 0
      let trigger: any
      let lenis: any
      let removeTicker: (() => void) | undefined
      let removeLenisScroll: (() => void) | undefined

      const mobile = isMobileViewport()
      // More parallelism during warmup for fast scrolls into not-yet-visited sections.
      let maxConcurrent = mobile ? 6 : 10
      const NEAR_WINDOW_BEHIND = mobile ? 36 : 72
      const NEAR_WINDOW_AHEAD = mobile ? 110 : 220
      const DECODE_RADIUS = mobile ? 28 : 56
      const MAX_CACHE = mobile ? 240 : 420
      const PROTECTED_WINDOW = mobile ? 72 : 140
      const PRELOAD_RADIUS = mobile ? 90 : 170
      const reduced = prefersReducedMotion()

      const updateLoaderUi = (pct: number) => {
        const clampedPct = clamp(pct, 0, 100)
        if (valueRef.current) valueRef.current.textContent = `${clampedPct}%`
        if (fillRef.current) fillRef.current.style.transform = `scaleX(${clampedPct / 100})`
        if (barRef.current) barRef.current.setAttribute('aria-valuenow', String(clampedPct))
      }

      const markReady = () => {
        if (initialReady || destroyed) return
        initialReady = true
        setReady(true)
        if (loaderRef.current) loaderRef.current.setAttribute('data-ready', 'true')
        // Keep higher concurrency a bit longer so fast scrolls don't outrun decoding.
        window.setTimeout(() => {
          maxConcurrent = mobile ? 4 : 6
        }, 2500)
        if (!reduced) startBackgroundLoad()
      }

      const updateLoadPercent = () => {
        const pct = Math.min(100, Math.round((settledInitial / INITIAL_FRAMES) * 100))
        updateLoaderUi(pct)
      }

      const scheduleDraw = () => {
        if (destroyed || pendingDraw) return
        pendingDraw = true
        rafId = window.requestAnimationFrame(() => {
          pendingDraw = false
          rafId = 0
          // Draw the latest requested frame (coalesces rapid scroll updates).
          drawFrame(desiredFrame)
        })
      }

      const setCanvasSize = () => {
        const dpr = targetDpr()
        const width = window.innerWidth
        const height = window.innerHeight
        const nextWidth = Math.max(1, Math.floor(width * dpr))
        const nextHeight = Math.max(1, Math.floor(height * dpr))
        if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
          canvas.width = nextWidth
          canvas.height = nextHeight
        }
        context.setTransform(1, 0, 0, 1, 0, 0)
        context.imageSmoothingEnabled = true
        context.imageSmoothingQuality = 'high'
      }

      const isFrameReady = (index: number) => {
        const img = images[index]
        return !!img && img.complete && img.naturalWidth > 0
      }

      const drawImageFrame = (index: number) => {
        const img = images[index]
        if (!img || !img.complete || !img.naturalWidth) return false
        if (drawnFrame === index && canvas.width > 0 && canvas.height > 0) return true
        setCanvasSize()
        drawCover(context, img, canvas.width, canvas.height)
        drawnFrame = index
        return true
      }

      const findBestRenderableFrame = (target: number): number | null => {
        if (isFrameReady(target)) return target

        // Prefer the closest frame in the direction we came from (keeps motion continuous),
        // then fall back to the closest frame in the travel direction.
        const backStep = scrollDirection >= 0 ? -1 : 1
        const forwardStep = -backStep
        const maxDistance = 96

        for (let distance = 1; distance <= maxDistance; distance += 1) {
          const primary = target + backStep * distance
          if (primary >= 1 && primary <= TOTAL_FRAMES && isFrameReady(primary)) return primary
          const secondary = target + forwardStep * distance
          if (secondary >= 1 && secondary <= TOTAL_FRAMES && isFrameReady(secondary)) return secondary
        }

        // If nothing nearby, keep the last rendered frame rather than jumping far away.
        if (isFrameReady(drawnFrame)) return drawnFrame
        if (isFrameReady(currentFrame)) return currentFrame
        return null
      }

      const drawFrame = (frame: number) => {
        if (destroyed) return

        // Fast path: exact frame is ready.
        if (drawImageFrame(frame)) return

        // If this exact frame failed to load, fall back to nearest renderable frame.
        if (failed.has(frame)) {
          const fallback = findBestRenderableFrame(frame)
          if (fallback != null) drawImageFrame(fallback)
          return
        }

        // Exact frame not ready: request it, keep showing closest available frame, retry on rAF.
        requestFrame(frame, 'high')
        ensureNearWindow(frame)

        const fallback = findBestRenderableFrame(frame)
        if (fallback != null && fallback !== frame) {
          drawImageFrame(fallback)
        }

        // Retry until the latest desired frame can be drawn (coalesced by rAF).
        scheduleDraw()
      }


      const decodeImage = (index: number, img: HTMLImageElement) => {
        if (decoded.has(index) || !img.decode) return
        // Decode ahead of draw to avoid main-thread decode stalls during scroll.
        void img
          .decode()
          .then(() => {
            if (destroyed) return
            decoded.add(index)
            // If this frame is (or became) the desired frame, draw immediately on next rAF.
            if (index === desiredFrame) scheduleDraw()
          })
          .catch(() => {
            /* decode failure is non-fatal; browser can still render */
          })
      }

      const maybeDrawIfCurrent = (index: number) => {
        // Only react if the loaded frame is what we currently want (latest scroll position).
        if (index === desiredFrame) scheduleDraw()
      }

      let settledReadyFrames = 0
      const onImageSettled = (index: number) => {
        if (index <= INITIAL_FRAMES) {
          settledInitial += 1
          if (!initialReady) updateLoadPercent()
        }
        if (index <= READY_FRAMES) {
          settledReadyFrames += 1
          // Reveal early once the top/hero range is ready so frame 1+ can track scroll immediately.
          if (settledReadyFrames >= READY_FRAMES) markReady()
        }
        // If we revealed early (or user fast-scrolled), keep trying to draw the latest frame.
        if (initialReady && Math.abs(index - desiredFrame) <= 24) {
          scheduleDraw()
        }
      }

      const deferredQueue: Array<{ index: number; priority: 'high' | 'low' }> = []
      const queued = new Set<number>()

      const pumpDeferred = () => {
        if (destroyed) return
        // Prioritize frames closest to the current desired frame and in scroll direction.
        if (deferredQueue.length > 1) {
          const dir = scrollDirection >= 0 ? 1 : -1
          deferredQueue.sort((a, b) => {
            const da = a.index - desiredFrame
            const db = b.index - desiredFrame
            const aDir = da === 0 ? 0 : (da > 0 ? 1 : -1)
            const bDir = db === 0 ? 0 : (db > 0 ? 1 : -1)
            const aAhead = aDir === dir ? 0 : 1
            const bAhead = bDir === dir ? 0 : 1
            if (aAhead !== bAhead) return aAhead - bAhead
            const ad = Math.abs(da)
            const bd = Math.abs(db)
            if (ad !== bd) return ad - bd
            if (a.priority !== b.priority) return a.priority === 'high' ? -1 : 1
            return 0
          })
        }

        // Drain deferred requests first (includes initial preload frames).
        for (let i = 0; i < deferredQueue.length && activeLoads < maxConcurrent; ) {
          const item = deferredQueue[i]
          if (!item || requested.has(item.index) || failed.has(item.index)) {
            queued.delete(item?.index ?? -1)
            deferredQueue.splice(i, 1)
            continue
          }
          deferredQueue.splice(i, 1)
          queued.delete(item.index)
          requestFrameNow(item.index, item.priority)
        }
      }

      const requestFrameNow = (index: number, priority: 'high' | 'low' = 'low') => {
        if (destroyed) return
        if (index < 1 || index > TOTAL_FRAMES) return
        if (requested.has(index)) return

        requested.add(index)
        activeLoads += 1

        const img = new Image()
        img.decoding = 'async'
        // fetchPriority is supported by modern browsers; safe to set.
        try {
          ;(img as HTMLImageElement & { fetchPriority?: string }).fetchPriority =
            priority === 'high' ? 'high' : 'low'
        } catch {
          /* ignore */
        }
        images[index] = img

        img.onload = () => {
          if (destroyed) return
          activeLoads -= 1
          failed.delete(index)
          // Decode near the latest desired frame (direction-aware) to prevent scroll stalls.
          if (Math.abs(index - desiredFrame) <= DECODE_RADIUS) {
            decodeImage(index, img)
          }
          maybeDrawIfCurrent(index)
          onImageSettled(index)
          pumpDeferred()
          pumpQueue()
        }

        img.onerror = () => {
          if (destroyed) return
          activeLoads -= 1
          failed.add(index)
          requested.delete(index)
          // Count as settled so initial loading can't hang on a broken frame.
          onImageSettled(index)
          pumpDeferred()
          pumpQueue()
        }

        img.src = frameUrl(index)
      }

      const requestFrame = (index: number, priority: 'high' | 'low' = 'low') => {
        if (destroyed) return
        if (index < 1 || index > TOTAL_FRAMES) return
        if (requested.has(index) || failed.has(index) || queued.has(index)) return
        if (activeLoads >= maxConcurrent) {
          // Queue instead of dropping so initial/background preloads actually happen.
          queued.add(index)
          deferredQueue.push({ index, priority })
          return
        }
        requestFrameNow(index, priority)
      }

      const backgroundQueue: number[] = []
      let backgroundCursor = 0

      const buildBackgroundQueue = () => {
        backgroundQueue.length = 0
        // Prioritize frames near the current frame, biased to scroll direction.
        const nearStart = clamp(desiredFrame - NEAR_WINDOW_BEHIND, 1, TOTAL_FRAMES)
        const nearEnd = clamp(desiredFrame + NEAR_WINDOW_AHEAD, 1, TOTAL_FRAMES)
        const seen = new Set<number>()

        const push = (i: number) => {
          if (i < 1 || i > TOTAL_FRAMES) return
          if (seen.has(i) || requested.has(i) || failed.has(i) || queued.has(i)) return
          seen.add(i)
          backgroundQueue.push(i)
        }

        const dir = scrollDirection >= 0 ? 1 : -1
        const forwardEnd = dir > 0 ? nearEnd : nearStart
        const backwardEnd = dir > 0 ? nearStart : nearEnd

        for (let i = desiredFrame; dir > 0 ? i <= forwardEnd : i >= forwardEnd; i += dir) push(i)
        for (let i = desiredFrame - dir; dir > 0 ? i >= backwardEnd : i <= backwardEnd; i -= dir) push(i)

        // Fill the rest of the sequence progressively.
        for (let i = INITIAL_FRAMES + 1; i <= TOTAL_FRAMES; i += 1) push(i)
        for (let i = 1; i <= INITIAL_FRAMES; i += 1) push(i)
        backgroundCursor = 0
      }

      const pumpQueue = () => {
        if (destroyed || !initialReady) return
        pumpDeferred()
        if (activeLoads >= maxConcurrent) return

        // Rebuild queue occasionally to keep it centered around current frame.
        if (backgroundQueue.length === 0 || backgroundCursor >= backgroundQueue.length) {
          buildBackgroundQueue()
        }

        while (activeLoads < maxConcurrent && backgroundCursor < backgroundQueue.length) {
          const next = backgroundQueue[backgroundCursor++]
          if (next == null) break
          if (requested.has(next) || failed.has(next) || queued.has(next)) continue
          const distance = Math.abs(next - desiredFrame)
          requestFrame(next, distance <= 24 ? 'high' : 'low')
        }
      }

      const pruneCache = (frame: number) => {
        // Keep a rolling window in memory to avoid unbounded growth on long sessions.
        const protectedStart = clamp(frame - PROTECTED_WINDOW, 1, TOTAL_FRAMES)
        const protectedEnd = clamp(frame + PROTECTED_WINDOW, 1, TOTAL_FRAMES)
        let cached = 0
        for (let i = 1; i <= TOTAL_FRAMES; i += 1) {
          if (images[i]) cached += 1
        }
        if (cached <= MAX_CACHE) return

        for (let i = 1; i <= TOTAL_FRAMES && cached > MAX_CACHE; i += 1) {
          if (i >= protectedStart && i <= protectedEnd) continue
          if (i === drawnFrame || i === currentFrame) continue
          const img = images[i]
          if (!img) continue
          // Don't evict in-flight requests; handlers are still needed for load accounting.
          if (!img.complete) continue
          img.onload = null
          img.onerror = null
          // Drop decoded bitmap reference; browser HTTP cache can still serve re-requests.
          images[i] = undefined
          requested.delete(i)
          decoded.delete(i)
          failed.delete(i)
          cached -= 1
        }
      }

      const ensureNearWindow = (frame: number) => {
        // Bias preloading in the current scroll direction so fast scrolls don't outrun decode.
        const dir = scrollDirection >= 0 ? 1 : -1
        const ahead = dir > 0
          ? { from: frame, to: clamp(frame + PRELOAD_RADIUS, 1, TOTAL_FRAMES) }
          : { from: frame, to: clamp(frame - PRELOAD_RADIUS, 1, TOTAL_FRAMES) }
        const behind = dir > 0
          ? { from: frame - 1, to: clamp(frame - Math.floor(PRELOAD_RADIUS * 0.45), 1, TOTAL_FRAMES) }
          : { from: frame + 1, to: clamp(frame + Math.floor(PRELOAD_RADIUS * 0.45), 1, TOTAL_FRAMES) }

        const enqueueRange = (from: number, to: number, step: number) => {
          for (let i = from; step > 0 ? i <= to : i >= to; i += step) {
            if (requested.has(i) || queued.has(i) || failed.has(i)) continue
            const distance = Math.abs(i - frame)
            requestFrame(i, distance <= 20 ? 'high' : 'low')
          }
        }

        // Ahead first (direction of travel), then a smaller trailing buffer.
        enqueueRange(ahead.from, ahead.to, dir)
        enqueueRange(behind.from, behind.to, -dir)

        // Also ensure the immediate neighborhood is requested even around direction flips.
        const localStart = clamp(frame - 12, 1, TOTAL_FRAMES)
        const localEnd = clamp(frame + 12, 1, TOTAL_FRAMES)
        for (let i = localStart; i <= localEnd; i += 1) {
          if (!requested.has(i) && !queued.has(i) && !failed.has(i)) requestFrame(i, 'high')
        }

        // During fast movement, reprioritize pending loads toward the new target.
        if (deferredQueue.length > 1) {
          deferredQueue.sort((a, b) => {
            const da = a.index - frame
            const db = b.index - frame
            const aAhead = (da === 0 || (da > 0 === dir > 0)) ? 0 : 1
            const bAhead = (db === 0 || (db > 0 === dir > 0)) ? 0 : 1
            if (aAhead !== bAhead) return aAhead - bAhead
            return Math.abs(da) - Math.abs(db)
          })
        }

        pruneCache(frame)
        if (initialReady) pumpQueue()
      }

      const startBackgroundLoad = () => {
        if (backgroundStarted || destroyed) return
        backgroundStarted = true
        buildBackgroundQueue()
        pumpQueue()
      }

      // Initial preload: prioritize the first hero frames so top-scroll responds immediately,
      // then continue loading the full initial window in the background.
      updateLoaderUi(0)
      requestFrame(1, 'high')

      if (reduced) {
        // Static fallback: no scroll-driven animation, no need to preload sequence.
        settledInitial = INITIAL_FRAMES - 1
        settledReadyFrames = READY_FRAMES
        updateLoaderUi(100)
        markReady()
      } else {
        // Hero range first (fixes "top frames feel stuck" while sequence is still warming up).
        for (let i = 2; i <= READY_FRAMES; i += 1) {
          requestFrame(i, 'high')
        }
        for (let i = READY_FRAMES + 1; i <= INITIAL_FRAMES; i += 1) {
          requestFrame(i, i <= 120 ? 'high' : 'low')
        }
      }

      // Fallback: don't block forever if some images fail/hang.
      readyTimeout = window.setTimeout(() => {
        if (!initialReady) markReady()
      }, 12000)

      const syncToProgress = (progress: number) => {
        const p = clamp(progress, 0, 1)
        const delta = p - lastProgress
        if (delta > 0.00001) scrollDirection = 1
        else if (delta < -0.00001) scrollDirection = -1
        lastProgress = p

        // Direct 0-1 -> 1-768 mapping (spec).
        const nextFrame = frameFromProgress(p)
        desiredFrame = nextFrame
        ensureNearWindow(nextFrame)

        // Draw immediately when the exact target frame is already available.
        if (drawImageFrame(nextFrame)) return

        // Otherwise keep last frame visible and retry on rAF until the latest target is ready.
        scheduleDraw()
      }

      let removeLoadRefresh: (() => void) | undefined
      let resizeRaf = 0
      const onResize = () => {
        if (resizeRaf) return
        resizeRaf = window.requestAnimationFrame(() => {
          resizeRaf = 0
          // Resize only affects rendering, not frame selection.
          drawnFrame = 0
          if (lenis) lenis.resize()
          if (trigger) trigger.refresh()
          // Re-sync to current scroll position after layout changes.
          if (trigger) {
            syncToProgress(trigger.progress ?? 0)
          } else {
            scheduleDraw()
          }
        })
      }

      window.addEventListener('resize', onResize, { passive: true })

      if (reduced) {
        // Static fallback: show frame 1, no scroll-driven animation.
        currentFrame = 1
        // Draw as soon as frame 1 is available; onload handler will also schedule.
        scheduleDraw()
        // Still reveal once initial frames are ready (or timeout).
      } else {
        // Lenis smooth scrolling + GSAP ScrollTrigger: scroll-driven (no autoplay).
        // Lenis interpolates wheel/touch scroll on GSAP's rAF ticker (smooth at display refresh).
        lenis = new Lenis({
          duration: mobile ? 0.95 : 1.1,
          smoothWheel: true,
          syncTouch: false,
          wheelMultiplier: 1,
          touchMultiplier: 1,
        })

        // Keep ScrollTrigger in sync with Lenis' smooth scroll position.
        const onLenisScroll = () => ScrollTrigger.update()
        lenis.on('scroll', onLenisScroll)
        removeLenisScroll = () => {
          lenis.off('scroll', onLenisScroll)
        }

        // Drive Lenis from GSAP ticker (requestAnimationFrame-based).
        const ticker = (time: number) => {
          lenis.raf(time * 1000)
        }
        gsap.ticker.add(ticker)
        // Keep animation timing stable under frame drops.
        gsap.ticker.lagSmoothing(0)
        removeTicker = () => {
          gsap.ticker.remove(ticker)
        }


        // One ScrollTrigger scrub tied to full-page scroll progress.
        // The canvas is fixed behind existing sections (no separate demo page),
        // so progress across the real site maps directly to the frame sequence.
        // No autoplay and no time-based frame advancement.
        trigger = ScrollTrigger.create({
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self: { progress: number }) => {
            syncToProgress(self.progress)
          },
        })

        // Render the initial frame for the current scroll position.
        const initialProgress = trigger.progress || 0
        lastProgress = initialProgress
        const initialFrame = frameFromProgress(initialProgress)
        desiredFrame = initialFrame
        currentFrame = initialFrame
        ensureNearWindow(initialFrame)
        scheduleDraw()

        // Ensure ScrollTrigger measurements are accurate after layout settles.
        const refreshAndSync = () => {
          if (destroyed) return
          if (lenis) lenis.resize()
          ScrollTrigger.refresh()
          syncToProgress(trigger?.progress ?? 0)
        }

        const onLoad = () => refreshAndSync()
        window.addEventListener('load', onLoad, { once: true })
        removeLoadRefresh = () => window.removeEventListener('load', onLoad)
        window.requestAnimationFrame(refreshAndSync)
      }

      cleanup = () => {
        window.clearTimeout(readyTimeout)
        window.removeEventListener('resize', onResize)
        if (removeLoadRefresh) removeLoadRefresh()
        if (resizeRaf) window.cancelAnimationFrame(resizeRaf)
        if (rafId) window.cancelAnimationFrame(rafId)
        if (removeLenisScroll) removeLenisScroll()
        if (removeTicker) removeTicker()
        if (trigger) trigger.kill()
        if (lenis) lenis.destroy()
        // Clear image callbacks to release references.
        for (let i = 1; i <= TOTAL_FRAMES; i += 1) {
          const img = images[i]
          if (img) {
            img.onload = null
            img.onerror = null
            img.src = ''
          }
          images[i] = undefined
        }
        requested.clear()
        queued.clear()
        decoded.clear()
        failed.clear()
        deferredQueue.length = 0
        backgroundQueue.length = 0
      }
    })()

    return () => {
      destroyed = true
      cleanup()
    }
  }, [])

  return (
    <>
      <div className="autumn-sequence" aria-hidden="true">
        <div className="autumn-sequence__sticky">
          <canvas ref={canvasRef} className="autumn-sequence__canvas" />
          <div className="autumn-sequence__scrim" />
        </div>
      </div>
      {mounted && (
        <div
          ref={loaderRef}
          className="autumn-loader"
          data-ready={ready ? 'true' : 'false'}
          aria-hidden={ready ? 'true' : 'false'}
        >
          <div className="autumn-loader__inner">
            <span className="autumn-loader__eyebrow">Tavryne Code</span>
            <div className="autumn-loader__row">
              <span className="autumn-loader__label">Loading autumn sequence</span>
              <span ref={valueRef} className="autumn-loader__value">0%</span>
            </div>
            <div
              ref={barRef}
              className="autumn-loader__bar"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={0}
              aria-label="Loading animation frames"
            >
              <span ref={fillRef} className="autumn-loader__fill" style={{ transform: 'scaleX(0)' }} />
            </div>
            <p className="autumn-loader__note">Scroll to move through the scene.</p>
          </div>
        </div>
      )}
    </>
  )
}
