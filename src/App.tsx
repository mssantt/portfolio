import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Courses } from './components/Courses'
import { Journey } from './components/Journey'
import { Strengths } from './components/Strengths'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-paper font-sans text-ink antialiased">
      <a
        href="#sobre"
        className="sr-only rounded-full bg-ink px-4 py-2 text-sm text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90]"
      >
        Pular para o conteúdo
      </a>
      <Nav />
      <main>
        <Hero />
        <About />
        <Courses />
        <Journey />
        <Strengths />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
