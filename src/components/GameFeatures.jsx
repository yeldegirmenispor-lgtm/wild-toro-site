export default function GameFeatures() {
  return (
    <section className="py-16 px-4 bg-gradient-to-b from-dark-bg to-night-blue-dark/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-display font-bold text-3xl md:text-4xl text-center mb-3">
          <span className="text-bull-red">Wild Toro</span> Nasıl Oynanır?
        </h2>
        <p className="text-center text-white/60 mb-12 max-w-2xl mx-auto">
          Toro Walking Wild ve Matador mekanikleriyle 178 Ways to Win sistemi
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Walking Wild */}
          <div className="glass rounded-2xl p-8 hover:border-bull-red/40 transition-all">
            <div className="text-5xl mb-4">🐂</div>
            <h3 className="font-display font-bold text-xl text-gold mb-3">Toro Walking Wild</h3>
            <p className="text-white/70 text-sm leading-relaxed">
              Toro Wild sembolü göründüğünde tüm makarayı (4 hücreyi) kaplar. Free spin turunda her spinde
              bir sütun sola kayarak ilerler. 5. makaradan 1. makaraya kadar yolculuk eder ve
              yolunda tüm Matadorları kaçırır.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-white/40">
              <span className="px-2 py-1 bg-bull-red/20 rounded-full text-bull-red">Özel Mekanik</span>
              <span className="px-2 py-1 bg-gold/20 rounded-full text-gold">Free Spin</span>
            </div>
          </div>

          {/* Matador Wild */}
          <div className="glass rounded-2xl p-8 hover:border-gold/40 transition-all">
            <div className="text-5xl mb-4">🕺</div>
            <h3 className="font-display font-bold text-xl text-gold mb-3">Matador Wild</h3>
            <p className="text-white/70 text-sm leading-relaxed">
              Toro göründüğünde Matador figürleri kaçar. Kaçarken makaralarda rastgele konumlara atlayarak
              Wild sembolü bırakırlar. Birden fazla Matador farklı sütunlara kaçabilir ve
              büyük çarpan kazançlar üretebilir.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-white/40">
              <span className="px-2 py-1 bg-purple-500/20 rounded-full text-purple-400">Dinamik Wild</span>
              <span className="px-2 py-1 bg-green-500/20 rounded-full text-green-400">Çarpan</span>
            </div>
          </div>

          {/* 178 Ways */}
          <div className="glass rounded-2xl p-8 hover:border-green-500/40 transition-all">
            <div className="text-5xl mb-4">🎰</div>
            <h3 className="font-display font-bold text-xl text-gold mb-3">178 Ways to Win</h3>
            <p className="text-white/70 text-sm leading-relaxed">
              Standart payline sistemi yerine 178 farklı kazanç yolu. Her sütunda 4 sembol bulunur.
              Aynı semboller soldan sağa bitişik sütunlarda göründüğünde kazanç oluşur.
              4×4×4×4×3 kombinasyonu ile geleneksel sistemlerden çok daha fazla kazanç imkânı.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-white/40">
              <span className="px-2 py-1 bg-blue-500/20 rounded-full text-blue-400">5×4 Grid</span>
              <span className="px-2 py-1 bg-yellow-500/20 rounded-full text-yellow-400">178 Yol</span>
            </div>
          </div>

          {/* Free Spin */}
          <div className="glass rounded-2xl p-8 hover:border-purple-500/40 transition-all">
            <div className="text-5xl mb-4">⭐</div>
            <h3 className="font-display font-bold text-xl text-gold mb-3">Free Spin Turu</h3>
            <p className="text-white/70 text-sm leading-relaxed">
              3 Scatter = 10 Free Spin, 4 Scatter = 15 Free Spin, 5 Scatter = 20 Free Spin.
              Free spin turunda Toro Walking Wild mekaniği aktif hale gelir ve
              en büyük kazançlar bu turda elde edilir.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-white/40">
              <span className="px-2 py-1 bg-pink-500/20 rounded-full text-pink-400">Scatter</span>
              <span className="px-2 py-1 bg-orange-500/20 rounded-full text-orange-400">10-20 FS</span>
            </div>
          </div>

          {/* Bet Levels */}
          <div className="glass rounded-2xl p-8 hover:border-blue-500/40 transition-all">
            <div className="text-5xl mb-4">📊</div>
            <h3 className="font-display font-bold text-xl text-gold mb-3">ELK Bet Levels</h3>
            <p className="text-white/70 text-sm leading-relaxed">
              Üç farklı bahis stratejisi: Level (1x, standart), Boost (1.5x, artırılmış scatter olasılığı),
              Hammer (2x, maksimum scatter olasılığı). Oyun tarzınıza göre seçim yapın.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-white/40">
              <span className="px-2 py-1 bg-teal-500/20 rounded-full text-teal-400">Strateji</span>
              <span className="px-2 py-1 bg-indigo-500/20 rounded-full text-indigo-400">3 Seviye</span>
            </div>
          </div>

          {/* High Value */}
          <div className="glass rounded-2xl p-8 hover:border-yellow-500/40 transition-all">
            <div className="text-5xl mb-4">🌹</div>
            <h3 className="font-display font-bold text-xl text-gold mb-3">Yüksek Ödemeler</h3>
            <p className="text-white/70 text-sm leading-relaxed">
              Kırmızı Gül en yüksek ödeme sembolüdür (150x). Trompet 100x, Kupa 75x,
              Maske 50x kazandırır. Toro ve Matador Wild'ları ile birleştiğinde
              tek spinde 5.000x bahis kazanmak mümkün.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-white/40">
              <span className="px-2 py-1 bg-red-500/20 rounded-full text-red-400">150x Gül</span>
              <span className="px-2 py-1 bg-amber-500/20 rounded-full text-amber-400">5000x Maks</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
