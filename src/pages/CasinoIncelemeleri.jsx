import { Helmet } from 'react-helmet-async'
import { casinos } from '../data/casinos'
import { Link } from 'react-router-dom'

export default function CasinoIncelemeleri() {
  return (
    <>
      <Helmet>
        <title>Wild Toro Casino İncelemeleri | En İyi ELK Studios Siteleri</title>
        <meta name="description" content="Wild Toro oynayabileceğiniz en iyi casino siteleri. Discount Casino, Jetbahis, Celtabet ve Lord Casino detaylı inceleme ve bonus karşılaştırması." />
        <meta name="keywords" content="wild toro casino, wild toro deneme bonusu, boga oyunu free spin veren siteler, elk studios casino" />
      </Helmet>
      <div className="pt-24 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          <nav className="flex items-center gap-2 text-sm text-white/40 mb-8">
            <Link to="/" className="hover:text-gold transition-colors no-underline text-white/40">Anasayfa</Link>
            <span>/</span>
            <span className="text-white/60">Casino İncelemeleri</span>
          </nav>

          <h1 className="font-display font-bold text-3xl md:text-5xl text-white mb-4 text-center">
            🏆 Wild Toro <span className="text-gold">Casino İncelemeleri</span>
          </h1>
          <p className="text-center text-white/60 mb-12 max-w-2xl mx-auto">
            ELK Studios Wild Toro boğa oyununu sunan güvenilir ve lisanslı casino siteleri.
            Bonus miktarı, free spin, çevrim şartı ve mobil uyumluluk karşılaştırması.
          </p>

          {/* Detailed Casino Reviews */}
          <div className="space-y-8">
            {casinos.map((casino, i) => (
              <div key={casino.name} className="glass rounded-2xl p-8">
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  <div className="flex-shrink-0 text-center">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${casino.color} flex items-center justify-center text-white font-bold text-2xl mb-2 mx-auto`}>
                      #{casino.badge}
                    </div>
                    <div className="flex items-center justify-center gap-1 text-sm">
                      {'⭐'.repeat(Math.floor(casino.rating))}
                    </div>
                    <div className="text-gold font-bold text-lg">{casino.rating}/5</div>
                  </div>

                  <div className="flex-1">
                    <h2 className="font-display font-bold text-2xl text-white mb-3">{casino.name}</h2>
                    <p className="text-white/60 text-sm leading-relaxed mb-4">
                      {casino.name}, ELK Studios'un Wild Toro boğa oyununu katalogunda bulunduran güvenilir bir online casino platformudur.
                      Yeni üyelere özel {casino.bonus} hoşgeldin bonusu ve {casino.freeSpin} bedava dönüş fırsatı sunmaktadır.
                      {casino.cevrim} çevrim şartına sahiptir.
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                      <div className="p-3 bg-white/5 rounded-xl text-center">
                        <div className="text-xs text-white/40">Bonus</div>
                        <div className="text-gold font-bold">{casino.bonus}</div>
                      </div>
                      <div className="p-3 bg-white/5 rounded-xl text-center">
                        <div className="text-xs text-white/40">Free Spin</div>
                        <div className="text-green-400 font-bold">{casino.freeSpin}</div>
                      </div>
                      <div className="p-3 bg-white/5 rounded-xl text-center">
                        <div className="text-xs text-white/40">Cevrim</div>
                        <div className="text-white font-bold">{casino.cevrim}</div>
                      </div>
                      <div className="p-3 bg-white/5 rounded-xl text-center">
                        <div className="text-xs text-white/40">Wild Toro</div>
                        <div className="text-green-400 font-bold">✓ Mevcut</div>
                      </div>
                      <div className="p-3 bg-white/5 rounded-xl text-center">
                        <div className="text-xs text-white/40">Mobil</div>
                        <div className="text-white font-bold">{casino.mobil}</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex-shrink-0">
                    <button className="px-6 py-3 bg-gradient-to-r from-bull-red to-bull-red-dark text-white font-bold rounded-xl hover:scale-105 transition-transform whitespace-nowrap">
                      Siteye Git →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bonus Comparison Table */}
          <div className="mt-12">
            <h2 className="font-display font-bold text-2xl text-gold text-center mb-8">Bonus Karşılaştırma Tablosu</h2>
            <div className="glass rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-bull-red/10 border-b border-white/10">
                      <th className="px-4 py-4 text-left text-gold font-display">Casino</th>
                      <th className="px-4 py-4 text-center text-gold font-display">Puan</th>
                      <th className="px-4 py-4 text-center text-gold font-display">Bonus</th>
                      <th className="px-4 py-4 text-center text-gold font-display">Free Spin</th>
                      <th className="px-4 py-4 text-center text-gold font-display">Cevrim</th>
                      <th className="px-4 py-4 text-center text-gold font-display">Mobil</th>
                    </tr>
                  </thead>
                  <tbody>
                    {casinos.map(casino => (
                      <tr key={casino.name} className="border-b border-white/5 hover:bg-white/5">
                        <td className="px-4 py-3 font-bold text-white">{casino.name}</td>
                        <td className="px-4 py-3 text-center text-gold">{casino.rating}/5</td>
                        <td className="px-4 py-3 text-center text-gold font-bold">{casino.bonus}</td>
                        <td className="px-4 py-3 text-center text-green-400">{casino.freeSpin}</td>
                        <td className="px-4 py-3 text-center text-white/80">{casino.cevrim}</td>
                        <td className="px-4 py-3 text-center text-white/80">{casino.mobil}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* SEO Content */}
          <div className="mt-12 glass rounded-2xl p-8 space-y-4 text-sm text-white/70 leading-relaxed">
            <h2 className="font-display font-bold text-xl text-gold">Wild Toro Deneme Bonusu Veren Siteler</h2>
            <p>
              Wild Toro boğa oyununu deneme bonusuyla oynamak istiyorsanız, yukarıdaki casino siteleri
              yeni üyelerine özel hoşgeldin bonusları sunmaktadır. Deneme bonusu ile Wild Toro'nun
              Walking Wild mekaniğini ve 178 Ways to Win sistemini gerçek parayla risk almadan deneyebilirsiniz.
            </p>
            <h3 className="font-display font-bold text-lg text-white mt-4">Wild Toro Free Spin Veren Siteler</h3>
            <p>
              ELK Studios'un boğa oyunu Wild Toro için bedava dönüş (free spin) sunan siteler, oyunculara
              Toro Walking Wild mekaniğini ücretsiz deneme fırsatı verir. Free spin bonusları genellikle
              hoşgeldin paketinin bir parçasıdır ve çevrim şartına tabidir.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
