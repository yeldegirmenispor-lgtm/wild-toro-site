import ArticleLayout from '../components/ArticleLayout'
import { Link } from 'react-router-dom'

export default function NasilOynanir() {
  return (
    <ArticleLayout
      title="Wild Toro Nasıl Oynanır? | 178 Ways ve Walking Wild Rehberi"
      description="Wild Toro nasıl oynanır? 5x4 grid, 178 Ways to Win, Toro Walking Wild ve Matador mekanikleri ile ELK Studios boğa oyunu rehberi."
      keywords="wild toro nasıl oynanır, boğa oyunu rehber, wild toro oyna, wild toro kurallar"
    >
      <p>
        Wild Toro, ELK Studios tarafından geliştirilen ve İspanyol boğa güreşi temasını slot dünyasına taşıyan
        benzersiz bir oyundur. Türkiye'de "boğa oyunu" olarak da bilinen bu oyun, geleneksel slot oyunlarından
        temelden farklı bir yapıya sahiptir. Bu rehberde Wild Toro'nun nasıl oynandığını adım adım anlatacağız.
      </p>

      <h2 className="font-display font-bold text-2xl text-gold mt-8 mb-4">Temel Oyun Yapısı</h2>
      <p>
        Wild Toro, 5 sütun ve 4 satırdan oluşan bir grid üzerinde oynanır. Toplam 20 sembol alanı vardır.
        Geleneksel payline sistemi yerine 178 Ways to Win kullanır. Bu, her sütunda en az bir eşleşme
        olduğunda soldan sağa kazanç oluşturan bir sistemdir.
      </p>

      <h2 className="font-display font-bold text-2xl text-gold mt-8 mb-4">178 Ways to Win Nasıl Çalışır?</h2>
      <p>
        Her sütunda 4 sembol bulunur. Aynı semboller soldan sağa bitişik sütunlarda göründüğünde kazanç oluşur.
        Belirli satırlarda dizilme gerekmez — sütun bazlı kombinasyonlar yeterlidir. Matematiksel olarak:
        4×4×4×4×3 + çeşitli kombinasyonlar = 178 farklı kazanç yolu.
      </p>

      <h2 className="font-display font-bold text-2xl text-gold mt-8 mb-4">Toro Walking Wild Mekaniği</h2>
      <p>
        Toro (Boğa) Wild sembolü oyunun kalbidir. Free spin turunda Toro göründüğünde tüm makarayı (4 hücreyi)
        kaplar ve her spinde bir sütun sola kayarak ilerler. 5. makaradan 1. makaraya kadar yolculuk eder.
      </p>
      <div className="glass rounded-xl p-6 my-6">
        <h3 className="font-bold text-white mb-3">Toro Yolculuğu:</h3>
        <ol className="space-y-2 list-decimal list-inside text-white/70">
          <li>Toro 5. makarada (en sağda) görünür — tüm 4 satırı kaplar</li>
          <li>Mevcut spinde 5. makaranın tamamı Wild olur → kazanç hesaplanır</li>
          <li>Sonraki spinde Toro bir sütun sola kayar (5. → 4. makara)</li>
          <li>4. makaranın tamamı Wild → kazanç hesaplanır</li>
          <li>Toro 3., 2., 1. makaraları sırayla geçer</li>
          <li>Toro 1. makarayı geçince free spin turu biter</li>
        </ol>
      </div>

      <h2 className="font-display font-bold text-2xl text-gold mt-8 mb-4">Matador Wild Sistemi</h2>
      <p>
        Toro göründüğünde ya da makaraları geçerken Matador figürleri Toro'dan kaçar. Matadorlar ekranda
        bulunduklarında rastgele konumlara atlayarak Wild sembolü bırakırlar. En iyi senaryoda birden fazla
        Matador farklı sütunlara kaçar ve büyük çarpan kazançlar oluşur.
      </p>

      <h2 className="font-display font-bold text-2xl text-gold mt-8 mb-4">Free Spin Kazanma</h2>
      <div className="glass rounded-xl p-6 my-6">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-3xl mb-2">⭐⭐⭐</div>
            <div className="text-gold font-bold">10 Free Spin</div>
          </div>
          <div>
            <div className="text-3xl mb-2">⭐⭐⭐⭐</div>
            <div className="text-gold font-bold">15 Free Spin</div>
          </div>
          <div>
            <div className="text-3xl mb-2">⭐⭐⭐⭐⭐</div>
            <div className="text-gold font-bold">20 Free Spin</div>
          </div>
        </div>
      </div>

      <h2 className="font-display font-bold text-2xl text-gold mt-8 mb-4">ELK Bet Levels</h2>
      <p>
        Wild Toro, ELK Studios'a özgü üç farklı bahis stratejisi sunar:
      </p>
      <div className="glass rounded-xl p-6 my-6">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <span className="px-3 py-1 bg-green-500/20 rounded-lg text-green-400 font-bold text-sm">Level (1x)</span>
            <span className="text-white/70 text-sm">Standart bahis, uzun oturumlar için ideal</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="px-3 py-1 bg-yellow-500/20 rounded-lg text-yellow-400 font-bold text-sm">Boost (1.5x)</span>
            <span className="text-white/70 text-sm">Artırılmış scatter olasılığı, dengeli strateji</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="px-3 py-1 bg-red-500/20 rounded-lg text-red-400 font-bold text-sm">Hammer (2x)</span>
            <span className="text-white/70 text-sm">Maksimum scatter olasılığı, kısa yüksek volatilite oturumları</span>
          </div>
        </div>
      </div>

      <div className="mt-8 text-center">
        <Link
          to="/wild-toro"
          className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-bull-red to-bull-red-dark text-white font-bold rounded-xl hover:scale-105 transition-transform no-underline"
        >
          🎰 Wild Toro Demo'yu Dene
        </Link>
      </div>
    </ArticleLayout>
  )
}
