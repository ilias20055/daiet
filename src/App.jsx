import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Programs from './pages/Programs.jsx'
import Recipes from './pages/Recipes.jsx'
import BMI from './pages/BMI.jsx'
import Testimonials from './pages/Testimonials.jsx'
import Contact from './pages/Contact.jsx'
import { useTheme } from './hooks/useTheme.jsx'

function App() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [location.pathname])

  return (
    <div className={`min-h-dvh selection:bg-green-500/30 ${isDark ? 'bg-black text-white' : 'bg-slate-50 text-slate-900'}`}>
      <div className="fixed inset-0 -z-10">
        <div className={`pointer-events-none absolute inset-0 ${isDark ? 'bg-[radial-gradient(800px_circle_at_20%_10%,rgba(34,197,94,0.08),transparent_60%),radial-gradient(700px_circle_at_80%_30%,rgba(34,197,94,0.06),transparent_60%),radial-gradient(600px_circle_at_50%_80%,rgba(34,197,94,0.05),transparent_60%)]' : 'bg-[radial-gradient(800px_circle_at_20%_10%,rgba(34,197,94,0.13),transparent_60%),radial-gradient(700px_circle_at_80%_30%,rgba(34,197,94,0.08),transparent_60%),radial-gradient(600px_circle_at_50%_80%,rgba(34,197,94,0.06),transparent_60%)]'}`}></div>
        <div className={`pointer-events-none absolute inset-0 ${isDark ? 'bg-linear-to-b from-black via-black/90 to-black' : 'bg-linear-to-b from-white/95 via-white/85 to-slate-100/95'}`}></div>
      </div>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/bmi" element={<BMI />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
