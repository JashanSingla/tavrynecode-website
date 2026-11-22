import { LINKS } from '../data'

const FAQ_ITEMS = [
  {
    question: 'What is Tavryne Code?',
    answer:
      'Tavryne Code (also written TavryneCode or Tavryne) is a lightweight, native code editor written in Rust. It ships as a single binary for Windows, macOS and Linux, with no Electron, Chromium, Node.js or JavaScript runtime.',
  },
  {
    question: 'Is Tavryne Code a good lightweight code editor?',
    answer:
      'Yes. Tavryne Code is designed for developers who want a fast, lightweight code editor without a browser engine. The portable Windows build is a few megabytes, and the editor, terminal, syntax engine and formatter all ship in that binary.',
  },
  {
    question: 'Is Tavryne Code free and open source?',
    answer:
      'Yes. Tavryne Code is free and MIT licensed. The source code, releases and documentation are on GitHub at pjprogrammers/tavrynecode.',
  },
  {
    question: 'Does Tavryne Code use Electron or Chromium?',
    answer:
      'No. Tavryne Code is written in Rust and uses egui and eframe for rendering. It does not bundle Electron, Chromium, Node.js or a JavaScript runtime, so there is no browser engine to boot.',
  },
  {
    question: 'Which operating systems does Tavryne Code support?',
    answer:
      'Tavryne Code runs on Windows 10 and 11 x64, macOS 11 or later on Intel and Apple Silicon, and Linux on Debian 12 or Ubuntu 22.04 and later x64. Downloads include installers, portable ZIPs, a universal DMG, a Debian package, an AppImage and a tarball.',
  },
  {
    question: 'What languages does Tavryne Code support?',
    answer:
      'Tavryne Code includes embedded syntax highlighting for 16 languages: Rust, C, C++, Python, Java, JavaScript, TypeScript, HTML, CSS, JSON, TOML, YAML, Markdown, Bash, SQL and R.',
  },
  {
    question: 'Is Tavryne Code a VS Code alternative?',
    answer:
      'Tavryne Code is a lightweight alternative to Electron-based editors such as VS Code for developers whose work is covered by its built-in features: rope-backed editing, multiple cursors, split panes, workspace search, 16 languages, formatting, themes, an integrated terminal and CodeRun. It does not aim to replicate every VS Code extension.',
  },
  {
    question: 'Does Tavryne Code work offline?',
    answer:
      'Yes. Tavryne Code works offline: the editor, syntax highlighting, formatting and terminal run locally without an account or cloud service. CodeRun installs on first use and is verified against the release checksum.',
  },
  {
    question: 'How big is Tavryne Code?',
    answer:
      'The portable Windows build is a few megabytes. Exact sizes for every installer and archive are shown in the download table and come from the latest GitHub release assets.',
  },
  {
    question: 'What is the best code editor for a lightweight setup?',
    answer:
      'There is no single best editor for everyone. If you want a fast, native, lightweight code editor without Electron, Tavryne Code is built for that use case. It combines a single-binary install with a terminal, 16 languages, formatting and themes.',
  },
  {
    question: 'Where can I download Tavryne Code?',
    answer:
      'Download the latest release from the download section on this page or from github.com/pjprogrammers/tavrynecode/releases. Builds are available for Windows, macOS and Linux.',
  },
  {
    question: 'What is CodeRun?',
    answer:
      "CodeRun is Tavryne Code's built-in run integration. It installs on first use, verifies the download against the release checksum, saves the active file and runs it in the integrated terminal.",
  },
]

const FACTS = [
  { label: 'Written in', value: 'Rust' },
  { label: 'Portable size', value: 'A few MB' },
  { label: 'Browser engines', value: '0' },
  { label: 'Languages', value: '16' },
  { label: 'Platforms', value: 'Windows, macOS, Linux' },
  { label: 'License', value: 'MIT' },
]

export function Faq() {
  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <div className="shell">
        <div className="section-head">
          <p className="label">09 / FAQ</p>
          <div className="section-head__body">
            <h2 className="h2" id="faq-title">
              Tavryne Code, in plain answers.
            </h2>
            <p className="lede">
              Tavryne Code is a lightweight native code editor written in Rust. It is also written
              TavryneCode or Tavryne. It ships as one binary for Windows, macOS and Linux, with no
              Electron, Chromium, Node.js or JavaScript runtime.
            </p>
          </div>
        </div>

        <ul className="faq__facts" aria-label="Tavryne Code at a glance">
          {FACTS.map((fact) => (
            <li key={fact.label}>
              <span>{fact.label}</span>
              <strong>{fact.value}</strong>
            </li>
          ))}
        </ul>

        <div className="faq__grid">
          {FAQ_ITEMS.map((item) => (
            <article className="faq__item" key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>

        <p className="faq__note">
          Looking for a fast, lightweight VS Code alternative?{' '}
          <a href="#download">Download Tavryne Code</a> for Windows, macOS or Linux, or read the{' '}
          <a href={LINKS.docs} target="_blank" rel="noreferrer">
            documentation
          </a>
          .
        </p>
      </div>
    </section>
  )
}
