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
      const queued = new Set<number>()
      const urgentQueue: number[] = []
      const backgroundQueue: number[] = []
      const inFlight = new Map<number, HTMLImageElement>()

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
      let lastDirectionPreloadFrame = -999
      let lastDirectionPreloadDir = 1
      let lastPruneFrame = 1
      let backgroundCursor = 0

      const mobile = isMobileViewport()
      // More parallelism during warmup for fast scrolls into not-yet-visited sections.
      let maxConcurrent = mobile ? 8 : 12
      const AHEAD_PRELOAD = mobile ? 110 : 190
      const BEHIND_PRELOAD = mobile ? 44 : 80
      const URGENT_AHEAD = mobile ? 36 : 64
      const URGENT_BEHIND = mobile ? 10 : 20
      const MAX_CACHE = mobile ? 260 : 460
      const PROTECTED_WINDOW = mobile ? 110 : 180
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
        // Keep higher concurrency a bit longer so fast scrolls don't outrun loading.
        window.setTimeout(() => {
          maxConcurrent = mobile ? 5 : 7
        }, 5000)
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
        // Use browser default quality for smoother high-rate canvas updates.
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

        // Prefer the closest frame behind movement (continuous), then ahead.
        // Scan the full sequence so fast jumps never "freeze" on a stale frame.
        const backStep = scrollDirection >= 0 ? -1 : 1
        const forwardStep = -backStep

        for (let distance = 1; distance < TOTAL_FRAMES; distance += 1) {
          const primary = target + backStep * distance
          if (primary >= 1 && primary <= TOTAL_FRAMES && isFrameReady(primary)) return primary
          const secondary = target + forwardStep * distance
          if (secondary >= 1 && secondary <= TOTAL_FRAMES && isFrameReady(secondary)) return secondary
        }

        // Keep the last rendered frame rather than going blank.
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
        // On fast jumps into unloaded areas, cancel stale far-away in-flight requests so the
        // browser connection budget is used for frames around the new target.
        if (Math.abs(frame - drawnFrame) > 24) {
          cancelStaleInFlight(frame, true)
        }
        requestFrame(frame)
        buildUrgentQueue(frame)
        pumpLoads()

        const fallback = findBestRenderableFrame(frame)
        if (fallback != null && fallback !== frame) {
          drawImageFrame(fallback)
        }

        // Retry until the latest desired frame can be drawn (coalesced by rAF).
        scheduleDraw()
      }

      const maybeDrawIfUseful = (index: number) => {
        if (index === desiredFrame) {
          scheduleDraw()
          return
        }
        // If target isn't ready, a closer newly-loaded frame can reduce perceived freeze.
        if (!isFrameReady(desiredFrame)) {
          const dLoaded = Math.abs(index - desiredFrame)
          const dDrawn = Math.abs(drawnFrame - desiredFrame)
          if (dLoaded <= dDrawn) scheduleDraw()
        }
      }

      const decodeImage = (index: number, img: HTMLImageElement) => {
        if (decoded.has(index) || !img.decode) return
        // Decode ahead of draw to avoid main-thread decode stalls during scroll.
        void img
          .decode()
          .then(() => {
            if (destroyed) return
            decoded.add(index)
            maybeDrawIfUseful(index)
          })
          .catch(() => {
            /* decode failure is non-fatal; browser can still render */
          })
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
        // If user fast-scrolled into unloaded territory, keep trying the latest frame.
        if (!isFrameReady(desiredFrame) && Math.abs(index - desiredFrame) <= 40) {
          scheduleDraw()
        }
      }

      const canQueueFrame = (index: number) => {
        return (
          index >= 1 &&
          index <= TOTAL_FRAMES &&
          !requested.has(index) &&
          !failed.has(index) &&
          !queued.has(index)
        )
      }

      const canQueueUrgentFrame = (index: number) => {
        return (
          index >= 1 &&
          index <= TOTAL_FRAMES &&
          !requested.has(index) &&
          !failed.has(index)
        )
      }

      const enqueueUrgent = (index: number) => {
        if (!canQueueUrgentFrame(index)) return
        // May already be in background queue; urgent queue gets priority.
        if (!queued.has(index)) queued.add(index)
        urgentQueue.push(index)
      }

      const clearUrgentQueue = () => {
        // Drop stale pending urgent entries so fast scroll can reprioritize.
        for (const index of urgentQueue) queued.delete(index)
        urgentQueue.length = 0
      }

      const clearBackgroundQueue = () => {
        for (let i = backgroundCursor; i < backgroundQueue.length; i += 1) {
          const index = backgroundQueue[i]
          if (index != null) queued.delete(index)
        }
        backgroundQueue.length = 0
        backgroundCursor = 0
      }

      const cancelStaleInFlight = (frame: number, force = false) => {
        if (inFlight.size === 0) return
        const keepRadius = mobile ? 96 : 160
        const minActiveToCancel = force ? 2 : Math.max(3, Math.floor(maxConcurrent * 0.75))
        if (activeLoads < minActiveToCancel) return

        const lo = Math.min(frame, drawnFrame)
        const hi = Math.max(frame, drawnFrame)

        for (const [index, img] of inFlight) {
          const distanceToTarget = Math.abs(index - frame)
          if (distanceToTarget <= keepRadius) continue
          // Keep frames on the path between current drawn frame and target (useful during fast scroll).
          if (index >= lo - 8 && index <= hi + 8) continue

          // Free connection slots for frames near the new scroll target.
          img.onload = null
          img.onerror = null
          try {
            img.src = ''
          } catch {
            /* ignore */
          }
          if (images[index] === img) images[index] = undefined
          inFlight.delete(index)
          requested.delete(index)
          queued.delete(index)
          activeLoads = Math.max(0, activeLoads - 1)
        }
      }

      const pumpLoads = () => {
        if (destroyed) return
        while (activeLoads < maxConcurrent && urgentQueue.length > 0) {
          const index = urgentQueue.shift()
          if (index == null) break
          queued.delete(index)
          if (requested.has(index) || failed.has(index)) continue
          requestFrameNow(index)
        }
        while (activeLoads < maxConcurrent && backgroundQueue.length > 0) {
          const index = backgroundQueue[backgroundCursor++]
          if (index == null) {
            backgroundQueue.length = 0
            backgroundCursor = 0
            break
          }
          queued.delete(index)
          if (requested.has(index) || failed.has(index)) continue
          requestFrameNow(index)
        }

        // If we ran out of background work, rebuild around the latest target.
        if (
          initialReady &&
          activeLoads < maxConcurrent &&
          urgentQueue.length === 0 &&
          backgroundCursor >= backgroundQueue.length
        ) {
          // Rebuild lazily only when there's capacity to use it.
          buildBackgroundQueue(desiredFrame)
          while (activeLoads < maxConcurrent && backgroundQueue.length > 0 && backgroundCursor < backgroundQueue.length) {
            const index = backgroundQueue[backgroundCursor++]
            if (index == null) break
            queued.delete(index)
            if (requested.has(index) || failed.has(index)) continue
            requestFrameNow(index)
          }
        }
      }

      const requestFrameNow = (index: number) => {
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
            Math.abs(index - desiredFrame) <= URGENT_AHEAD ? 'high' : 'low'
        } catch {
          /* ignore */
        }
        images[index] = img
        inFlight.set(index, img)

        img.onload = () => {
          if (destroyed) return
          activeLoads -= 1
          inFlight.delete(index)
          failed.delete(index)
          maybeDrawIfUseful(index)
          // Decode near the latest desired frame to prevent scroll stalls.
          if (Math.abs(index - desiredFrame) <= URGENT_AHEAD + 12) {
            decodeImage(index, img)
          }
          onImageSettled(index)
          pumpLoads()
        }

        img.onerror = () => {
          if (destroyed) return
          activeLoads -= 1
          inFlight.delete(index)
          failed.add(index)
          requested.delete(index)
          // Count as settled so initial loading can't hang on a broken frame.
          onImageSettled(index)
          pumpLoads()
        }

        img.src = frameUrl(index)
      }

      const requestFrame = (index: number) => {
        if (destroyed) return
        if (index < 1 || index > TOTAL_FRAMES) return
        if (requested.has(index) || failed.has(index)) return
        if (activeLoads >= maxConcurrent) {
          enqueueUrgent(index)
          return
        }
        requestFrameNow(index)
      }

      const buildUrgentQueue = (frame: number) => {
        // Rebuild urgent queue for the latest target so fast scrolls don't get stuck behind stale loads.
        clearUrgentQueue()

        const dir = scrollDirection >= 0 ? 1 : -1
        const push = (i: number) => {
          if (!canQueueFrame(i)) return
          queued.add(i)
          urgentQueue.push(i)
        }

        // Exact target first.
        push(frame)
        // Immediate neighborhood around target (both sides) to avoid single-frame gaps.
        for (let i = 1; i <= 8; i += 1) {
          push(frame + dir * i)
          push(frame - dir * i)
        }
        // Prioritize frames in scroll direction.
        for (let i = 9; i <= URGENT_AHEAD; i += 1) push(frame + dir * i)
        // Small trailing buffer for quick reversals.
        for (let i = 9; i <= URGENT_BEHIND; i += 1) push(frame - dir * i)

        if (initialReady) pumpLoads()
      }

      const buildBackgroundQueue = (frame: number) => {
        clearBackgroundQueue()
        // Keep queued markers for urgent items; background will just skip duplicates.
        const dir = scrollDirection >= 0 ? 1 : -1
        const aheadLimit = clamp(frame + dir * AHEAD_PRELOAD, 1, TOTAL_FRAMES)
        const behindLimit = clamp(frame - dir * BEHIND_PRELOAD, 1, TOTAL_FRAMES)

        const push = (i: number) => {
          if (!canQueueFrame(i)) return
          queued.add(i)
          backgroundQueue.push(i)
        }

        // Directional buffer around current frame.
        for (let i = frame; dir > 0 ? i <= aheadLimit : i >= aheadLimit; i += dir) push(i)
        for (let i = frame - dir; dir > 0 ? i >= behindLimit : i <= behindLimit; i -= dir) push(i)

        // Sparse pass across the whole sequence so far jumps have nearby frames.
        for (let i = 1; i <= TOTAL_FRAMES; i += 6) push(i)
        // Fill the remaining frames progressively.
        for (let i = 1; i <= TOTAL_FRAMES; i += 1) push(i)
      }

      const scheduleDirectionalPreload = (frame: number) => {
        // Avoid heavy preload work on every tiny scroll update.
        if (
          frame === lastDirectionPreloadFrame &&
          scrollDirection === lastDirectionPreloadDir
        ) {
          return
        }
        if (
          Math.abs(frame - lastDirectionPreloadFrame) < 4 &&
          scrollDirection === lastDirectionPreloadDir
        ) {
          return
        }
        lastDirectionPreloadFrame = frame
        lastDirectionPreloadDir = scrollDirection

        buildBackgroundQueue(frame)
        pruneCache(frame)
        if (initialReady) pumpLoads()
      }

      const pruneCache = (frame: number) => {
        // Keep a rolling window in memory to avoid unbounded growth on long sessions.
        if (Math.abs(frame - lastPruneFrame) < 16) return
        lastPruneFrame = frame

        const protectedStart = clamp(frame - PROTECTED_WINDOW, 1, TOTAL_FRAMES)
        const protectedEnd = clamp(frame + PROTECTED_WINDOW, 1, TOTAL_FRAMES)
        let cached = 0
        for (let i = 1; i <= TOTAL_FRAMES; i += 1) {
          if (images[i]) cached += 1
        }
        if (cached <= MAX_CACHE) return

        for (let i = 1; i <= TOTAL_FRAMES && cached > MAX_CACHE; i += 1) {
          if (i >= protectedStart && i <= protectedEnd) continue
          if (i === drawnFrame || i === desiredFrame) continue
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

      const startBackgroundLoad = () => {
        if (backgroundStarted || destroyed) return
        backgroundStarted = true
        scheduleDirectionalPreload(desiredFrame)
      }

      // Initial preload: prioritize the first hero frames so top-scroll responds immediately,
      // then continue loading the full initial window in the background.
      updateLoaderUi(0)
      requestFrame(1)

      if (reduced) {
        // Static fallback: no scroll-driven animation, no need to preload sequence.
        settledInitial = INITIAL_FRAMES - 1
        settledReadyFrames = READY_FRAMES
        updateLoaderUi(100)
        markReady()
      } else {
        // Hero range first (fixes "top frames feel stuck" while sequence is still warming up).
        for (let i = 2; i <= READY_FRAMES; i += 1) requestFrame(i)
        for (let i = READY_FRAMES + 1; i <= INITIAL_FRAMES; i += 1) requestFrame(i)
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
        if (nextFrame === desiredFrame && isFrameReady(nextFrame) && drawnFrame === nextFrame) {
          return
        }
        desiredFrame = nextFrame
        currentFrame = nextFrame

        // Keep a small urgent buffer around the target for fast scrolls.
        if (!isFrameReady(nextFrame)) {
          cancelStaleInFlight(nextFrame, Math.abs(nextFrame - drawnFrame) > 36)
        }
        buildUrgentQueue(nextFrame)
        scheduleDirectionalPreload(nextFrame)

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
        desiredFrame = 1
        // Draw as soon as frame 1 is available; onload handler will also schedule.
        scheduleDraw()
        // Still reveal once initial frames are ready (or timeout).
      } else {
        // Lenis smooth scrolling + GSAP ScrollTrigger: scroll-driven (no autoplay).
        // Lenis interpolates wheel/touch scroll on GSAP's rAF ticker (smooth at display refresh).
        lenis = new Lenis({
          duration: mobile ? 0.8 : 0.95,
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
        // Small scrub smooths wheel jitter while keeping fast scroll responsive.
        trigger = ScrollTrigger.create({
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.12,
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
        buildUrgentQueue(initialFrame)
        scheduleDirectionalPreload(initialFrame)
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
            // Don't clear src for in-flight/loaded images aggressively; dropping refs is enough.
          }
          images[i] = undefined
        }
        requested.clear()
        queued.clear()
        decoded.clear()
        failed.clear()
        inFlight.clear()
        urgentQueue.length = 0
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
