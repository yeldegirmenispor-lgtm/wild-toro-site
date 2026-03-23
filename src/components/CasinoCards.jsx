import { casinos } from '../data/casinos'

export default function CasinoCards() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-display font-bold text-3xl md:text-4xl text-center mb-3">
          <span className="text-gold">Wild Toro</span> Oynayabileceğiniz Casinolar
        </h2>
        <p className="text-center text-white/60 mb-10 max-w-2xl mx-auto">
          ELK Studios Wild Toro slot oyununu sunan güvenilir ve lisanslı casino siteleri
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {casinos.map((casino, i) => (
            <div
              key={casino.name}
              className="relative glass rounded-2xl p-6 hover:scale-105 transition-transform group"
            >
              {/* Badge */}
              <div className={`absolute -top-3 -right-3 w-10 h-10 rounded-full bg-gradient-to-r ${casino.color} flex items-center justify-center text-white font-bold text-sm shadow-lg`}>
                #{casino.badge}
              </div>

              <div className="text-center mb-4">
                <h3 className="font-display font-bold text-xl text-white mb-1">{casino.name}</h3>
                <div className="flex items-center justify-center gap-1">
                  {'⭐'.repeat(Math.floor(casino.rating))}
                  <span className="text-gold font-bold ml-1">{casino.rating}/5</span>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-white/50">Bonus</span>
                  <span className="text-gold font-bold">{casino.bonus}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-white/50">Free Spin</span>
                  <span className="text-green-400 font-bold">{casino.freeSpin}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-white/50">Cevrim</span>
                  <span className="text-white/80">{casino.cevrim}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-white/50">Wild Toro</span>
                  <span className="text-green-400">✓ Mevcut</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-white/50">Mobil</span>
                  <span className="text-white/80">{casino.mobil}</span>
                </div>
              </div>

              <button className="mt-6 w-full py-3 bg-gradient-to-r from-bull-red to-bull-red-dark text-white font-bold rounded-xl hover:shadow-lg hover:shadow-bull-red/30 transition-all">
                Siteye Git →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
