import { LINKS } from '../data'

const FAQ_ITEMS = [
  {
    question: 'What is Tavryne Code?',
    answer:
      'Tavryne Code is a lightweight, native code editor built with Rust and GPUI. It is designed to feel fast, use little memory, and avoid browser-engine overhead.',
  },
  {
    question: 'How lightweight is it?',
    answer:
      'On our Windows benchmark, Tavryne Code used about 3.2 MiB of idle RAM, took about 22.1 MiB on disk, and opened a file in about 340 ms. Real numbers depend on platform and workload, but the goal is simple: stay small and responsive.',
  },
  {
    question: 'Does it have AI features?',
    answer:
      'Yes. Tavryne Code includes an agent panel with ACP support for providers like OpenCode, Claude, Codex, Gemini, and GitHub Copilot. It also includes Memory Optimizer and Token Saver controls for agent sessions.',
  },
  {
    question: 'Can I change themes, backgrounds, and icons?',
    answer:
      'Yes. It ships with 7 built-in themes, supports custom backgrounds and Liquid Glass, and supports icon themes including Material icons. You can also install compatible VS Code themes and extensions.',
  },
  {
    question: 'Which languages are supported?',
    answer:
      'Tavryne Code supports syntax highlighting for 200+ languages through a fast native highlighting engine. Common languages, config formats, scripts, and docs work out of the box.',
  },
  {
    question: 'Is it open source?',
    answer:
      'Yes. Tavryne Code is free and open source under the GPL-3.0-or-later license. Source code, releases, and issues are on GitHub.',
  },
  {
    question: 'Does it work offline?',
    answer:
      'The editor, terminal, syntax highlighting, Git tools, and local workflows work locally. AI features only use external providers when you configure and use them.',
  },
  {
    question: 'What is WizTree in Tavryne Code?',
    answer:
      'It is a built-in disk usage analyzer inspired by treemap-style disk tools. You can open it with Ctrl+Shift+Y, and agents can use @wiztree context to understand large folders quickly.',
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
