import useDepth from './hooks/useDepth'
import useSmoothScroll from './hooks/useSmoothScroll'
import About from './components/About'
import Header from './components/Header'
import Hero from './components/Hero'
import PrincipleBand from './components/PrincipleBand'
import Services from './components/Services'
import Studio from './components/Studio'
import VideoSection from './components/VideoSection'
import Process from './components/Process'
import Evidence from './components/Evidence'
import Products from './components/Products'
import Team from './components/Team'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  useSmoothScroll()
  useDepth()

  return (
    <>
      <Header />
      <main>
        <Hero />
        <PrincipleBand />
        <About />
        <Services />
        <Studio />
        <VideoSection />
        <Process />
        <Evidence />
        <Products />
        <Team />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
