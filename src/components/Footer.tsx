import { LINKS, PLATFORM_META } from '../data'
import { usePlatform } from '../hooks'
import { getPlatformDownloads, useRelease } from '../release'
import { ArrowUpRight, DownloadIcon, GitHubIcon, Logo } from './Icons'

const COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'Weight', href: '#weight' },
      { label: 'Editing', href: '#editing' },
      { label: 'Terminal', href: '#terminal' },
      { label: 'Themes', href: '#themes' },
      { label: 'Download', href: '#download' },
      { label: 'FAQ', href: '#faq' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'GitHub', href: LINKS.repo },
      { label: 'Releases', href: LINKS.releases },
      { label: 'Documentation', href: LINKS.docs },
      { label: 'LLM summary', href: '/llms.txt' },
      { label: 'License', href: LINKS.license },
    ],
  },
  {
    title: 'Project',
    links: [
      { label: 'Architecture', href: LINKS.architecture },
      { label: 'CodeRun', href: LINKS.coderun },
      { label: 'Keybindings', href: LINKS.keybindings },
      { label: 'Issues', href: LINKS.issues },
    ],
  },
]

export function Footer() {
  const release = useRelease()
  const platform = usePlatform()
  const downloads = platform === 'other' ? null : getPlatformDownloads(release, platform)
  const downloadHref = downloads?.primary.url ?? release.htmlUrl
  const downloadLabel =
    platform === 'other' ? 'Download' : `Download for ${PLATFORM_META[platform].name}`

  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__close">
          <p className="footer__close-line">Go write something.</p>
          <div className="footer__close-actions">
            <a className="btn btn--primary" href={downloadHref}>
              <DownloadIcon size={16} />
              <span>{downloadLabel}</span>
              {downloads?.primary.size && (
                <span className="btn__meta" aria-hidden="true">
                  {downloads.primary.size}
                </span>
              )}
            </a>
            <a className="btn btn--ghost" href={LINKS.repo} target="_blank" rel="noreferrer">
              <GitHubIcon size={16} />
              <span>View source</span>
            </a>
          </div>
        </div>

        <div className="footer__cols">
          <div className="footer__brand">
            <a className="footer__brand-logo" href="#top" aria-label="Tavryne Code home">
              <Logo size={30} />
              <span>Tavryne Code</span>
            </a>
            <p>
              A lightweight native code editor for Windows, macOS and Linux. Written in Rust. MIT
              licensed.
            </p>
            <a
              className="footer__github"
              href={LINKS.repo}
              target="_blank"
              rel="noreferrer"
            >
              <GitHubIcon size={15} />
              pjprogrammers/tavrynecode
              <ArrowUpRight size={12} />
            </a>
          </div>

          {COLUMNS.map((column) => (
            <nav className="footer__col" key={column.title} aria-label={column.title}>
              <p className="footer__col-title">{column.title}</p>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="footer__bottom">
          <span>
            Tavryne Code · TavryneCode · MIT licensed · {release.tag}
          </span>
          <span>Interface previews are illustrative.</span>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  )
}
