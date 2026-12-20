import { LINKS } from '../data'

const FAQ_ITEMS = [
  {
    question: 'What is Tavryne Code?',
    answer:
      'Tavryne Code is a lightweight code editor in Rust built with GPUI. It is a fast, native code editor for Windows, macOS, and Linux with no Electron, Chromium, or Node.js runtime.',
  },
  {
    question: 'Is Tavryne Code a Rust GPUI code editor?',
    answer:
      'Yes. Tavryne Code is written in Rust and rendered with GPUI. That native Rust + GPUI stack gives it fast startup, low RAM use, and a smooth desktop UI without a browser engine.',
  },
  {
    question: 'How lightweight is Tavryne Code?',
    answer:
      'On the project’s Windows benchmark (idle, no file open), Tavryne Code used about 3.2 MiB of RAM, took about 22.1 MiB on disk, and opened a file in about 340 ms. Results vary by machine and workload, but the goal is simple: stay small and responsive.',
  },
  {
    question: 'Is Tavryne Code a VS Code alternative?',
    answer:
      'Yes. Tavryne Code is a lightweight VS Code alternative for developers who want a native code editor with low RAM use, fast startup, AI agents, terminal, Git tools, themes, icons, and extension support.',
  },
  {
    question: 'Is Tavryne Code better than VS Code?',
    answer:
      'It depends on your workflow. Tavryne Code is better when you want a lightweight code editor in Rust with much lower RAM use, fast native performance, and no Electron overhead. VS Code may still be better if you rely on a specific extension or ecosystem feature you cannot replace yet.',
  },
  {
    question: 'Does Tavryne Code have AI features?',
    answer:
      'Yes. Tavryne Code includes an AI agent panel with ACP support for providers like OpenCode, Claude, Codex, Gemini, and GitHub Copilot. It also includes Memory Optimizer and Token Saver controls for agent sessions.',
  },
  {
    question: 'Can I change themes, backgrounds, and icons?',
    answer:
      'Yes. Tavryne Code ships with 7 built-in themes, custom backgrounds, Liquid Glass, and icon themes including Material icons. It also supports VS Code themes and extensions.',
  },
  {
    question: 'Which languages are supported?',
    answer:
      'Tavryne Code supports syntax highlighting for 200+ languages through a fast native highlighting engine. Common languages, config formats, scripts, and docs work out of the box.',
  },
  {
    question: 'Is Tavryne Code open source?',
    answer:
      'Yes. Tavryne Code is free and open source under the GPL-3.0-or-later license. The source code, releases, and documentation are available on GitHub.',
  },
  {
    question: 'Does Tavryne Code work offline?',
    answer:
      'Yes. The editor, terminal, syntax highlighting, Git tools, and local workflows run locally. AI features only use external providers when you configure and use them.',
  },
]

const FACTS = [
  { label: 'Built with', value: 'Rust + GPUI' },
  { label: 'Idle RAM', value: '3.2 MiB' },
  { label: 'Disk size', value: '22.1 MiB' },
  { label: 'Languages', value: '200+' },
  { label: 'Platforms', value: 'Windows, macOS, Linux' },
  { label: 'License', value: 'GPL-3.0-or-later' },
]

export function Faq() {
  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <div className="shell">
        <div className="section-head">
          <p className="label">10 / FAQ</p>
          <div className="section-head__body">
            <h2 className="h2" id="faq-title">
              The short version.
            </h2>
            <p className="lede">
              Tavryne Code is a fast native code editor for developers who want modern features
              without the weight of a browser-based desktop app.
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
          Want the details? Read the{' '}
          <a href={LINKS.docs} target="_blank" rel="noreferrer">
            documentation
          </a>{' '}
          or browse the{' '}
          <a href={LINKS.repo} target="_blank" rel="noreferrer">
            source on GitHub
          </a>
          .
        </p>
      </div>
    </section>
  )
}
