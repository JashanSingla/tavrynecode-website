import { ReleaseProvider } from './release'
import { Architecture } from './components/Architecture'
import { CodeRun } from './components/CodeRun'
import { Details } from './components/Details'
import { Downloads } from './components/Downloads'
import { Editing } from './components/Editing'
import { Faq } from './components/Faq'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Terminal } from './components/Terminal'
import { Themes } from './components/Themes'
import { Weight } from './components/Weight'

export default function App() {
  return (
    <ReleaseProvider>
      <div className="page" id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Nav />
        <main id="main">
          <Hero />
          <Weight />
          <Editing />
          <Details />
          <Terminal />
          <Architecture />
          <Themes />
          <CodeRun />
          <Downloads />
          <Faq />
        </main>
        <Footer />
      </div>
    </ReleaseProvider>
  )
}
