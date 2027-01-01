import Hero from './components/hero/Hero.jsx'
import Footer from './components/layout/Footer.jsx'
import Header from './components/layout/Header.jsx'
import SkipLink from './components/layout/SkipLink.jsx'
import Contact from './components/sections/Contact.jsx'
import Experience from './components/sections/Experience.jsx'
import JobDemo from './components/sections/JobDemo.jsx'
import MoreProjects from './components/sections/MoreProjects.jsx'
import Portfolio from './components/sections/Portfolio.jsx'
import Services from './components/sections/Services.jsx'
import TechMarquee from './components/sections/TechMarquee.jsx'
import WhyHireMe from './components/sections/WhyHireMe.jsx'

export default function App() {
  return (
    <div id="top">
      <SkipLink />
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <Experience />
        <WhyHireMe />
        <Portfolio />
        <JobDemo />
        <Contact />
        <TechMarquee />
        <MoreProjects />
      </main>
      <Footer />
    </div>
  )
}
