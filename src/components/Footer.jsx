import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-night-blue-dark/80 border-t border-bull-red/20 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🐂</span>
              <span className="font-display font-bold text-xl text-gold">WILD TORO</span>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">
              ELK Studios'un efsanevi boğa oyunu Wild Toro hakkında kapsamlı rehber, demo ve strateji platformu.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-gold mb-4">Hızlı Erişim</h4>
            <div className="space-y-2">
              <Link to="/wild-toro" className="block text-sm text-white/60 hover:text-gold transition-colors no-underline">Demo Oyna</Link>
              <Link to="/wild-toro-nasil-oynanir" className="block text-sm text-white/60 hover:text-gold transition-colors no-underline">Nasıl Oynanır</Link>
              <Link to="/wild-toro-taktikleri" className="block text-sm text-white/60 hover:text-gold transition-colors no-underline">Taktikler</Link>
              <Link to="/casino-incelemeleri" className="block text-sm text-white/60 hover:text-gold transition-colors no-underline">Casino İncelemeleri</Link>
              <Link to="/sss" className="block text-sm text-white/60 hover:text-gold transition-colors no-underline">SSS</Link>
            </div>
          </div>

          {/* Articles */}
          <div>
            <h4 className="font-display font-bold text-gold mb-4">SEO Rehberler</h4>
            <div className="space-y-2">
              <Link to="/wild-toro-free-spin" className="block text-sm text-white/60 hover:text-gold transition-colors no-underline">Free Spin Rehberi</Link>
              <Link to="/wild-toro-rtp" className="block text-sm text-white/60 hover:text-gold transition-colors no-underline">RTP ve Volatilite</Link>
              <Link to="/boga-oyunu-rehberi" className="block text-sm text-white/60 hover:text-gold transition-colors no-underline">Boğa Oyunu Rehberi</Link>
              <Link to="/wild-toro-yuruyen-wild" className="block text-sm text-white/60 hover:text-gold transition-colors no-underline">Yürüyen Wild Sistemi</Link>
              <Link to="/wild-toro-elk-studios" className="block text-sm text-white/60 hover:text-gold transition-colors no-underline">ELK Studios Rehberi</Link>
            </div>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-display font-bold text-gold mb-4">Bilgilendirme</h4>
            <div className="space-y-3 text-sm text-white/60">
              <p>Wild Toro, ELK Studios tarafından geliştirilmiş bir slot oyunudur.</p>
              <p>Bu site yalnızca bilgilendirme amaçlıdır. Kumar bağımlılığı konusunda yardım için profesyonel destek alın.</p>
              <p className="text-bull-red font-semibold">18+ | Sorumlu Oyun</p>
            </div>
          </div>
        </div>

        {/* Partner Links */}
        <div className="border-t border-white/10 mt-8 pt-8">
          <h4 className="font-display font-bold text-gold mb-4 text-center text-sm">Partner Siteler</h4>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://bedavaslotoyunlarioyna1.com/" target="_blank" rel="noopener noreferrer" className="text-xs text-white/40 hover:text-gold transition-colors no-underline">Bedava Slot Oyunları Oyna</a>
            <a href="https://demoslotoyunlarioyna1.top/" target="_blank" rel="noopener noreferrer" className="text-xs text-white/40 hover:text-gold transition-colors no-underline">Demo Slot Oyunları Oyna</a>
            <a href="https://anatoljhr.org/" target="_blank" rel="noopener noreferrer" className="text-xs text-white/40 hover:text-gold transition-colors no-underline">Anatol JHR</a>
            <a href="https://demoslotoyna.org/" target="_blank" rel="noopener noreferrer" className="text-xs text-white/40 hover:text-gold transition-colors no-underline">Demo Slot Oyna</a>
            <a href="https://www.biosimilars-congress.com/" target="_blank" rel="noopener noreferrer" className="text-xs text-white/40 hover:text-gold transition-colors no-underline">Biosimilars Congress</a>
          </div>
        </div>

        <div className="border-t border-white/10 mt-6 pt-6 text-center text-xs text-white/40">
          <p>Wild Toro, ELK Studios'un tescilli markası ve oyunudur. Bu site bağımsız bir bilgi platformudur.</p>
          <p className="mt-2">Sorumlu oyun oynayınız. Kumar bağımlılık yapabilir.</p>
        </div>
      </div>
    </footer>
  )
}
