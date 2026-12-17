import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { motion, useScroll } from 'framer-motion'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Navbar from './components/Navbar.jsx'
import Preloader from './components/Preloader.jsx'
import SmoothScroll from './components/SmoothScroll.jsx'
import TextReveal from './components/TextReveal.jsx'
import { portfolio } from './data/portfolio.js'
import './App.css'

const About = lazy(() => import('./components/About.jsx'))
const Contact = lazy(() => import('./components/Contact.jsx'))
const Experience = lazy(() => import('./components/Experience.jsx'))
const Gallery = lazy(() => import('./components/Gallery.jsx'))
const Projects = lazy(() => import('./components/Projects.jsx'))
const Process = lazy(() => import('./components/Process.jsx'))
const Services = lazy(() => import('./components/Services.jsx'))
const Skills = lazy(() => import('./components/Skills.jsx'))
const RouteShowcase = lazy(() => import('./components/RouteShowcase.jsx'))

function App() {
  const [loading, setLoading] = useState(() => !sessionStorage.getItem('portfolio-loaded'))
  const { scrollYProgress } = useScroll()
  const finishLoading = useCallback(() => {
    sessionStorage.setItem('portfolio-loaded', '1')
    setLoading(false)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('is-loading', loading)
    return () => document.body.classList.remove('is-loading')
  }, [loading])

  useEffect(() => {
    if (window.location.pathname !== '/') {
      window.history.replaceState({}, '', '/')
    }
  }, [])

  return (
    <SmoothScroll>
      {loading && <Preloader onComplete={finishLoading} />}
      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />
      <Navbar />
      <main>
        <Hero />
        <section className="manifesto section-pad" id="introduction" aria-label="Introduction">
          <p className="eyebrow"><span className="status-dot" /> A little about how I work</p>
          <TextReveal as="h2" className="manifesto-heading">
            I BUILD DIGITAL EXPERIENCES <span>THAT FEEL</span> AS GOOD AS THEY WORK.
          </TextReveal>
          <div className="manifesto-bottom">
            <span className="mono-label">01 / THE APPROACH</span>
            <p>Thoughtful by default. Distinct by design. Made to last beyond the first impression.</p>
          </div>
        </section>
        <Suspense fallback={null}>
          <About />
          <RouteShowcase route="about" onNavigate={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })} />
          <Process />
          <Skills />
          <Projects />
          <Experience />
          <Services />
          <Gallery />
          <Contact />
        </Suspense>
      </main>
      <Footer />
      <span className="sr-only">Portfolio of {portfolio.name}, {portfolio.title}</span>
    </SmoothScroll>
  )
}

export default App
