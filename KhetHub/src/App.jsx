import './App.css'
import Header from './components/layout/Header'
import HeroSection from './components/sections/HeroSection'
import AboutSection from './components/sections/AboutSection'
import ServicesSection from './components/sections/ServicesSection'
import HowSection from './components/sections/HowSection'
import FeaturesSection from './components/sections/FeaturesSection'
import ImpactSection from './components/sections/ImpactSection'
import TestimonialsSection from './components/sections/TestimonialsSection'
import BlogSection from './components/sections/BlogSection'
import FaqSection from './components/sections/FaqSection'
import CtaSection from './components/sections/CtaSection'
import ContactSection from './components/sections/ContactSection'
import Footer from './components/layout/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <div className="strip">
          <div className="strip-inner">
            <span className="strip-label">Trusted by</span>
            <div className="strip-logos">
              <span>NABARD</span>
              <span>ICAR</span>
              <span>Startup India</span>
              <span>AgriStack</span>
              <span>NDDB</span>
              <span>Krishi Vigyan</span>
            </div>
          </div>
        </div>
        <AboutSection />
        <ServicesSection />
        <HowSection />
        <FeaturesSection />
        <ImpactSection />
        <TestimonialsSection />
        <BlogSection />
        <FaqSection />
        <CtaSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}

export default App
