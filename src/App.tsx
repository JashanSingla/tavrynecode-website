import { ReleaseProvider } from './release'
import { Agents } from './components/Agents'
import { Architecture } from './components/Architecture'
import { AutumnSequence } from './components/AutumnSequence'
import { Details } from './components/Details'
import { Downloads } from './components/Downloads'
import { Editing } from './components/Editing'
import { Faq } from './components/Faq'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Run } from './components/Run'
import { Terminal } from './components/Terminal'
import { Themes } from './components/Themes'
import { Weight } from './components/Weight'

export default function App() {
  return (
    <ReleaseProvider>
      <div className="page" id="top">
        <AutumnSequence />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Nav />
        <main id="main">
          <Hero />
          <Weight />
          <Agents />
          <Editing />
          <Details />
          <Terminal />
          <Architecture />
          <Themes />
          <Run />
          <Downloads />
          <Faq />
        </main>
        <Footer />
      </div>
    </ReleaseProvider>
  )
}
