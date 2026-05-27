import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import MobileNav from '../components/MobileNav'
import Hero from '../components/Hero'
import Footer from '../components/Footer'

export default function LandingPage() {
  const navigate = useNavigate()
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (
    <div className="min-h-screen flex flex-col pt-16 pb-16 md:pb-0 bg-white text-neutral-900">

      <Navbar
        isLoggedIn={isLoggedIn}
        onAuthClick={() => navigate('/auth')}
        onLogOut={() => setIsLoggedIn(false)}
      />

      <main className="flex-1 w-full">
        <Hero
          onNavigateToPrograms={() => {}}
          onAuthClick={() => navigate('/auth')}
        />
      </main>

      <Footer />

      <MobileNav
        onAuthClick={() => navigate('/auth')}
      />

    </div>
  )
}
