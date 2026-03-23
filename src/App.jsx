import { Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import DemoPage from './pages/DemoPage'
import NasilOynanir from './pages/NasilOynanir'
import Taktikler from './pages/Taktikler'
import FreeSpinRehberi from './pages/FreeSpinRehberi'
import RTPAnaliz from './pages/RTPAnaliz'
import BogaOyunuRehberi from './pages/BogaOyunuRehberi'
import YuruyenWild from './pages/YuruyenWild'
import ElkStudios from './pages/ElkStudios'
import CasinoIncelemeleri from './pages/CasinoIncelemeleri'
import SSSPage from './pages/SSSPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/wild-toro" element={<DemoPage />} />
          <Route path="/wild-toro-nasil-oynanir" element={<NasilOynanir />} />
          <Route path="/wild-toro-taktikleri" element={<Taktikler />} />
          <Route path="/wild-toro-free-spin" element={<FreeSpinRehberi />} />
          <Route path="/wild-toro-rtp" element={<RTPAnaliz />} />
          <Route path="/boga-oyunu-rehberi" element={<BogaOyunuRehberi />} />
          <Route path="/wild-toro-yuruyen-wild" element={<YuruyenWild />} />
          <Route path="/wild-toro-elk-studios" element={<ElkStudios />} />
          <Route path="/casino-incelemeleri" element={<CasinoIncelemeleri />} />
          <Route path="/sss" element={<SSSPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
