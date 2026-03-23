import { Helmet } from 'react-helmet-async'
import FAQ from '../components/FAQ'
import { Link } from 'react-router-dom'

export default function SSSPage() {
  return (
    <>
      <Helmet>
        <title>Wild Toro SSS | Sık Sorulan Sorular</title>
        <meta name="description" content="Wild Toro boğa oyunu hakkında sık sorulan sorular. RTP, free spin, Walking Wild, Matador ve ELK Studios hakkında tüm cevaplar." />
        <meta name="keywords" content="wild toro sss, wild toro soru cevap, boga oyunu bilgi, wild toro yardim" />
      </Helmet>
      <div className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          <nav className="flex items-center gap-2 text-sm text-white/40 mb-8">
            <Link to="/" className="hover:text-gold transition-colors no-underline text-white/40">Anasayfa</Link>
            <span>/</span>
            <span className="text-white/60">SSS</span>
          </nav>

          <h1 className="font-display font-bold text-3xl md:text-5xl text-white mb-4 text-center">
            ❓ Sık Sorulan <span className="text-gold">Sorular</span>
          </h1>
          <p className="text-center text-white/60 mb-4 max-w-2xl mx-auto">
            Wild Toro boğa oyunu, ELK Studios, Walking Wild mekaniği ve 178 Ways to Win sistemi
            hakkında en çok sorulan sorular ve detaylı cevapları.
          </p>
        </div>
        <FAQ />

        <div className="max-w-3xl mx-auto px-4 mt-12 text-center">
          <p className="text-white/50 text-sm mb-6">
            Başka sorularınız mı var? Wild Toro hakkında daha fazla bilgi için rehberlerimize göz atın.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/wild-toro" className="px-5 py-2 glass rounded-xl text-white/70 hover:text-gold transition-all no-underline text-sm">
              🎰 Demo Oyna
            </Link>
            <Link to="/wild-toro-nasil-oynanir" className="px-5 py-2 glass rounded-xl text-white/70 hover:text-gold transition-all no-underline text-sm">
              📖 Nasıl Oynanır
            </Link>
            <Link to="/wild-toro-taktikleri" className="px-5 py-2 glass rounded-xl text-white/70 hover:text-gold transition-all no-underline text-sm">
              🎯 Taktikler
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
