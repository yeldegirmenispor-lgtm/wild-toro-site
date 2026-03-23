import { Helmet } from 'react-helmet-async'
import SlotDemo from '../components/SlotDemo'
import SymbolTable from '../components/SymbolTable'
import ResponsibleGaming from '../components/ResponsibleGaming'

export default function DemoPage() {
  return (
    <>
      <Helmet>
        <title>Wild Toro Demo Slot | 5x4 Grid - 178 Ways to Win | Ücretsiz Oyna</title>
        <meta name="description" content="Wild Toro demo slot oyununu ücretsiz oynayın. 5x4 grid, 178 Ways to Win, Toro Walking Wild ve Matador Wild mekanikleri. ELK Studios." />
        <meta name="keywords" content="wild toro demo, wild toro oyna, boğa oyunu demo, wild toro ücretsiz, elk studios demo" />
      </Helmet>
      <div className="pt-24">
        <div className="text-center px-4 mb-4">
          <h1 className="font-display font-bold text-4xl md:text-5xl">
            🐂 <span className="text-gold">Wild Toro</span> Demo Slot
          </h1>
          <p className="text-white/60 mt-3 max-w-2xl mx-auto">
            ELK Studios'un efsanevi boğa oyununu ücretsiz deneyin. 5×4 grid, 178 Ways to Win,
            Toro Walking Wild ve Matador Wild mekanikleriyle tam deneyim.
          </p>
        </div>
        <SlotDemo />

        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="glass rounded-2xl p-8 space-y-6">
            <h2 className="font-display font-bold text-2xl text-gold">Wild Toro Demo Hakkında</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-white/70">
              <div>
                <h3 className="font-bold text-white mb-2">Oyun Özellikleri</h3>
                <ul className="space-y-1 list-disc list-inside">
                  <li>5×4 grid yapısı (20 sembol alanı)</li>
                  <li>178 Ways to Win kazanç sistemi</li>
                  <li>Toro Walking Wild mekaniği</li>
                  <li>Matador kaçış Wild sistemi</li>
                  <li>ELK Bet Levels (Level, Boost, Hammer)</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-white mb-2">Teknik Bilgiler</h3>
                <ul className="space-y-1 list-disc list-inside">
                  <li>Sağlayıcı: ELK Studios</li>
                  <li>RTP: %96.40</li>
                  <li>Volatilite: Orta-Yüksek</li>
                  <li>Min Bahis: 0.20 TL</li>
                  <li>Maks Kazanç: ~5.000x bahis</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <SymbolTable />
        <ResponsibleGaming />
      </div>
    </>
  )
}
