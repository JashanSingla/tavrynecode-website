import { HERO_THEME, LINKS, PLATFORM_META } from '../data'
import { usePlatform } from '../hooks'
import { getPlatformDownloads, getPortableSize, useRelease } from '../release'
import { EditorWindow } from './EditorWindow'
import { DownloadIcon, GitHubIcon } from './Icons'

export function Hero() {
  const platform = usePlatform()
  const release = useRelease()
  const downloads = platform === 'other' ? null : getPlatformDownloads(release, platform)
  const downloadHref = downloads?.primary.url ?? release.htmlUrl
  const downloadLabel =
    platform === 'other' ? 'Download' : `Download for ${PLATFORM_META[platform].name}`
  const downloadSize = downloads?.primary.size
  const portableSize = getPortableSize(release)

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="shell hero__inner">
        <p className="eyebrow" data-enter="1">
          <span className="eyebrow__mark" aria-hidden="true" />
          Tavryne Code
          <span className="eyebrow__sep" aria-hidden="true">
            /
          </span>
          Native Rust editor
        </p>

        <h1 id="hero-title" data-enter="2">
          Tavryne Code — the <span className="hero__size">{portableSize}</span> native code editor.
          <br />
          Rust, not Electron.
        </h1>

        <p className="hero__sub" data-enter="3">
          A lightweight native code editor in a single binary.
          <br />
          No Electron, no Chromium, no runtime.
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
          {release.tag} <span aria-hidden="true">·</span> MIT licensed{' '}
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

      <a className="hero__cue" href="#weight" aria-label="Go to the weight section">
        <span aria-hidden="true" />
        Scroll
      </a>
    </section>
  )
}
