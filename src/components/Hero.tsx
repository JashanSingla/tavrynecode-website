import { LINKS, PLATFORM_META } from '../data'
import { usePlatform } from '../hooks'
import { getPlatformDownloads, useRelease } from '../release'
import { EditorWindow } from './EditorWindow'
import { DownloadIcon, GitHubIcon } from './Icons'
import { HERO_THEME } from '../data'

export function Hero() {
  const platform = usePlatform()
  const release = useRelease()
  const downloads = platform === 'other' ? null : getPlatformDownloads(release, platform)
  const downloadHref = downloads?.primary.url ?? release.htmlUrl
  const downloadLabel =
    platform === 'other' ? 'Download' : `Download for ${PLATFORM_META[platform].name}`
  const downloadSize = downloads?.primary.size

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="shell hero__inner">
        <p className="eyebrow" data-enter="1">
          <span className="eyebrow__mark" aria-hidden="true" />
          Tavryne Code
          <span className="eyebrow__sep" aria-hidden="true">
            /
          </span>
          Rust + GPUI
        </p>

        <h1 id="hero-title" data-enter="2">
          Tavryne Code.
          <br />
          The <span className="hero__size">Rust</span> code editor.
        </h1>

        <p className="hero__sub" data-enter="3">
          A lightweight code editor in Rust, built with GPUI. Native performance,
          about 3.2 MiB idle RAM, 22.1 MiB on disk, and no browser engine.
          A fast VS Code alternative when you want speed without the weight.
        </p>

        <div className="hero__actions" data-enter="4">
          <a className="btn btn--primary" href={downloadHref}>
            <DownloadIcon size={17} />
            <span>{downloadLabel}</span>
            {downloadSize && (
              <span className="btn__meta" aria-hidden="true">
                {downloadSize}
              </span>
            )}
          </a>
          <a
            className="btn btn--ghost"
            href={LINKS.repo}
            target="_blank"
            rel="noreferrer"
          >
            <GitHubIcon size={17} />
            <span>View source</span>
          </a>
        </div>

        <p className="hero__meta" data-enter="5">
          {release.tag} <span aria-hidden="true">·</span> GPL-3.0-or-later{' '}
          <span aria-hidden="true">·</span> Windows, macOS, Linux
        </p>
      </div>

      <div className="hero__stage" data-enter="6">
        <div className="hero__light" aria-hidden="true" />
        <div className="hero__frame">
          <EditorWindow
            theme={HERO_THEME}
            variant="hero"
            showSidebar
            showTerminal={false}
            showFind={false}
            showMinimap
            showCrumbs
            className="hero__editor"
          />
        </div>
        <div className="hero__fade" aria-hidden="true" />
      </div>

      <a className="hero__cue" href="#weight" aria-label="Go to the performance section">
        <span aria-hidden="true" />
        Scroll
      </a>
    </section>
  )
}
