import { useState, useCallback } from 'react'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { StatsBar } from './components/StatsBar'
import { ScholarshipsSection } from './components/ScholarshipsSection'
import { ProgramsSection } from './components/ProgramsSection'
import { NewsSection } from './components/NewsSection'
import { ApplicationInfo } from './components/ApplicationInfo'
import { SponsorsStrip } from './components/SponsorsStrip'
import { Footer } from './components/Footer'
import { SplashScreen } from './components/SplashScreen'

export default function App() {
  const [showSplash, setShowSplash] = useState(true)

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false)
  }, [])

  return (
    <div className="min-h-screen bg-navy-dark font-body text-white selection:bg-gold selection:text-navy">
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}

      <Navbar />

      <main>
        <HeroSection />
        <StatsBar />
        <ProgramsSection />
        <ScholarshipsSection />
        <NewsSection />
        <ApplicationInfo />
        <SponsorsStrip />
      </main>

      <Footer />
    </div>
  )
}
