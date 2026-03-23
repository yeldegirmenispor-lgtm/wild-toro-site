import { Helmet } from 'react-helmet-async'
import HeroSection from '../components/HeroSection'
import CasinoCards from '../components/CasinoCards'
import SlotDemo from '../components/SlotDemo'
import GameFeatures from '../components/GameFeatures'
import SymbolTable from '../components/SymbolTable'
import FAQ from '../components/FAQ'
import ResponsibleGaming from '../components/ResponsibleGaming'
import SEOBlock from '../components/SEOBlock'

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Wild Toro | Boğa Oyunu Slot Demo ve Rehber - ELK Studios</title>
        <meta name="description" content="Wild Toro boğa oyunu: ELK Studios'un 5x4 grid, 178 Ways to Win, Toro Walking Wild ve Matador mekanikleriyle slot deneyimi. Demo oyna, taktik öğren, casino karşılaştır." />
        <meta name="keywords" content="wild toro, boğa oyunu, wild toro slot, wild toro oyna, matador oyunu, elk studios, wild toro demo, walking wild" />
      </Helmet>
      <HeroSection />
      <CasinoCards />
      <SlotDemo />
      <GameFeatures />
      <SymbolTable />
      <SEOBlock />
      <FAQ limit={10} />
      <ResponsibleGaming />
    </>
  )
}
